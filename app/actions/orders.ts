"use server";

import { revalidatePath } from "next/cache";
import type { ResultSetHeader } from "mysql2";
import { getSession } from "@/lib/auth";
import { transaction } from "@/lib/db";
import type { CartItem, Product } from "@/lib/types";

export type CheckoutState = { error?: string; orderId?: number } | undefined;

export async function placeOrderAction(_state: CheckoutState, formData: FormData): Promise<CheckoutState> {
  const user = await getSession();
  if (!user || user.role !== "customer") {
    return { error: "Please log in as a customer before placing an order." };
  }

  let rawItems: unknown;
  try {
    rawItems = JSON.parse(String(formData.get("items") ?? "[]"));
  } catch {
    return { error: "Your cart could not be read. Please try again." };
  }

  const cart: CartItem[] = Array.isArray(rawItems)
    ? rawItems
        .filter((item): item is CartItem => {
          if (!item || typeof item !== "object") return false;
          const candidate = item as Partial<CartItem>;
          return (
            typeof candidate.productId === "number" &&
            typeof candidate.qty === "number" &&
            Number.isInteger(candidate.qty) &&
            candidate.qty > 0 &&
            candidate.qty <= 100
          );
        })
        .map((item) => ({ ...item, productId: Number(item.productId), qty: Number(item.qty) }))
    : [];

  if (cart.length === 0) return { error: "Your cart is empty." };

  const recipientName = String(formData.get("recipientName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();

  if (!recipientName || !phone || !address) {
    return { error: "Please fill in recipient name, phone and delivery address." };
  }

  try {
    const orderId = await transaction(async (connection) => {
      const ids = cart.map((item) => item.productId);
      const placeholders = ids.map(() => "?").join(",");
      const [rows] = await connection.execute(
        `SELECT id, name, price, stock FROM products WHERE active = 1 AND id IN (${placeholders})`,
        ids as never,
      );
      const products = rows as Product[];

      if (products.length !== new Set(ids).size) {
        throw new Error("One of your items is no longer available. Please review your cart.");
      }

      const lines = cart.map((item) => {
        const product = products.find((candidate) => candidate.id === item.productId);
        if (!product || product.stock < item.qty) {
          throw new Error(`Only ${product?.stock ?? 0} units of ${item.name} are in stock.`);
        }
        return { product, qty: item.qty };
      });

      const total = lines.reduce((sum, line) => sum + Number(line.product.price) * line.qty, 0);

      const [orderResult] = await connection.execute(
        `INSERT INTO orders
          (customer_id, total, payment_method, status, courier, recipient_name, phone, address, note)
         VALUES (?, ?, 'COD', 'Pending', 'Printive Courier', ?, ?, ?, ?)`,
        [user.id, total, recipientName, phone, address, note || null] as never,
      );
      const newOrderId = Number((orderResult as ResultSetHeader).insertId);
      const trackingNumber = `PRV-${Date.now().toString(36).toUpperCase()}-${newOrderId}`;

      await connection.execute("UPDATE orders SET tracking_number = ? WHERE id = ?", [
        trackingNumber,
        newOrderId,
      ] as never);

      for (const line of lines) {
        await connection.execute(
          "INSERT INTO order_items (order_id, product_id, name, qty, price) VALUES (?, ?, ?, ?, ?)",
          [newOrderId, line.product.id, line.product.name, line.qty, line.product.price] as never,
        );
        const [stockResult] = await connection.execute(
          "UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?",
          [line.qty, line.product.id, line.qty] as never,
        );
        if ((stockResult as ResultSetHeader).affectedRows !== 1) {
          throw new Error(`${line.product.name} just ran out of stock. Please review your cart.`);
        }
      }

      await connection.execute(
        "INSERT INTO tracking_events (order_id, status, location, note) VALUES (?, 'Pending', 'Colombo', ?)",
        [newOrderId, "Order placed. Cash on delivery selected."] as never,
      );

      return newOrderId;
    });

    revalidatePath("/shop");
    revalidatePath("/profile");
    revalidatePath("/admin");
    revalidatePath("/admin/orders");
    revalidatePath("/admin/stock");
    revalidatePath("/admin/products");
    return { orderId };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not place your order." };
  }
}
