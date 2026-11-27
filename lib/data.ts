import "server-only";

import { query } from "./db";
import type { Category, Order, OrderItem, OrderStatus, Product, Template, TrackingEvent, UserRow } from "./types";

const USER_FIELDS = "id, name, email, phone, address, role, created_at";
const ORDER_FIELDS =
  "o.id, o.customer_id, o.total, o.payment_method, o.status, o.courier, o.tracking_number, " +
  "o.recipient_name, o.phone, o.address, o.note, o.placed_at";

export async function getUserById(id: number) {
  const rows = await query<UserRow[]>(`SELECT ${USER_FIELDS} FROM users WHERE id = ?`, [id]);
  return rows[0] ?? null;
}

export async function getUserByEmail(email: string) {
  const rows = await query<UserRow[]>(
    "SELECT id, name, email, phone, address, role, password_hash FROM users WHERE email = ?",
    [email],
  );
  return rows[0] ?? null;
}

export async function getCategories(includeInactive = false) {
  return query<Category[]>(
    `SELECT id, name, slug, description, image, active FROM categories
     ${includeInactive ? "" : "WHERE active = 1"}
     ORDER BY id`,
  );
}

export async function getCategoryBySlug(slug: string) {
  const rows = await query<Category[]>(
    "SELECT id, name, slug, description, image, active FROM categories WHERE slug = ? AND active = 1",
    [slug],
  );
  return rows[0] ?? null;
}

export async function getTemplates(includeInactive = false) {
  return query<Template[]>(
    `SELECT t.id, t.name, t.category_id, c.name AS category_name, t.description, t.price, t.image, t.active
     FROM templates t
     LEFT JOIN categories c ON c.id = t.category_id
     ${includeInactive ? "" : "WHERE t.active = 1"}
     ORDER BY t.id`,
  );
}

export async function getProducts(includeInactive = false) {
  return query<Product[]>(
    `SELECT * FROM products
     ${includeInactive ? "" : "WHERE active = 1"}
     ORDER BY id`,
  );
}

export async function getProductsByCategoryId(categoryId: number) {
  return query<Product[]>(
    `SELECT p.* FROM products p
     JOIN categories c ON c.id = p.category_id
     WHERE p.active = 1 AND c.active = 1 AND c.id = ?
     ORDER BY p.id`,
    [categoryId],
  );
}

export async function getProductsByIds(ids: number[]) {
  if (ids.length === 0) return [] as Product[];
  const placeholders = ids.map(() => "?").join(",");
  return query<Product[]>(`SELECT * FROM products WHERE active = 1 AND id IN (${placeholders})`, ids);
}

export async function getCustomers() {
  return query<Array<UserRow & { order_count: number; total_spent: string }>>(
    `SELECT u.id, u.name, u.email, u.phone, u.address, u.role, u.created_at,
      COUNT(o.id) AS order_count, COALESCE(SUM(o.total), 0) AS total_spent
     FROM users u
     LEFT JOIN orders o ON o.customer_id = u.id
     WHERE u.role = 'customer'
     GROUP BY u.id
     ORDER BY u.id DESC`,
  );
}

export async function getOrders(status?: string) {
  const allowed: OrderStatus[] = ["Pending", "Packed", "Shipped", "Out for delivery", "Delivered", "Cancelled"];
  const filter = status && allowed.includes(status as OrderStatus) ? status : null;
  return query<Array<Order & { item_count: number }>>(
    `SELECT ${ORDER_FIELDS}, u.name AS customer_name, u.email AS customer_email,
      (SELECT COUNT(*) FROM order_items oi WHERE oi.order_id = o.id) AS item_count
     FROM orders o
     JOIN users u ON u.id = o.customer_id
     ${filter ? "WHERE o.status = ?" : ""}
     ORDER BY o.id DESC`,
    filter ? [filter] : [],
  );
}

export async function getCustomerOrders(customerId: number) {
  return query<Array<Order & { item_count: number }>>(
    `SELECT ${ORDER_FIELDS},
      (SELECT COUNT(*) FROM order_items oi WHERE oi.order_id = o.id) AS item_count
     FROM orders o
     WHERE o.customer_id = ?
     ORDER BY o.id DESC`,
    [customerId],
  );
}

export async function getOrderById(id: number) {
  const rows = await query<Order[]>(
    `SELECT ${ORDER_FIELDS}, u.name AS customer_name, u.email AS customer_email
     FROM orders o
     JOIN users u ON u.id = o.customer_id
     WHERE o.id = ?`,
    [id],
  );
  return rows[0] ?? null;
}

export async function getOrderItems(orderId: number) {
  return query<OrderItem[]>("SELECT * FROM order_items WHERE order_id = ? ORDER BY id", [orderId]);
}

export async function getTrackingEvents(orderId: number) {
  return query<TrackingEvent[]>("SELECT * FROM tracking_events WHERE order_id = ? ORDER BY id", [orderId]);
}

export async function findOrderForTracking(trackingNumber: string, email: string) {
  const rows = await query<Order[]>(
    `SELECT ${ORDER_FIELDS}, u.name AS customer_name
     FROM orders o
     JOIN users u ON u.id = o.customer_id
     WHERE o.tracking_number = ? AND u.email = ?`,
    [trackingNumber, email],
  );
  return rows[0] ?? null;
}

export async function getDashboardStats() {
  const [customerRows, stockRows, orderRows, lowStockRows, recentRows] = await Promise.all([
    query<Array<{ count: number }>>("SELECT COUNT(*) AS count FROM users WHERE role = 'customer'"),
    query<Array<{ count: number; units: number }>>(
      "SELECT COUNT(*) AS count, COALESCE(SUM(stock), 0) AS units FROM products WHERE active = 1",
    ),
    query<Array<{ count: number; revenue: string }>>(
      "SELECT COUNT(*) AS count, COALESCE(SUM(total), 0) AS revenue FROM orders",
    ),
    query<Product[]>("SELECT * FROM products WHERE active = 1 AND stock <= 10 ORDER BY stock ASC"),
    query<Order[]>(
      `SELECT ${ORDER_FIELDS}, u.name AS customer_name
       FROM orders o JOIN users u ON u.id = o.customer_id
       ORDER BY o.id DESC LIMIT 5`,
    ),
  ]);

  return {
    customers: Number(customerRows[0]?.count ?? 0),
    products: Number(stockRows[0]?.count ?? 0),
    stockUnits: Number(stockRows[0]?.units ?? 0),
    orders: Number(orderRows[0]?.count ?? 0),
    revenue: Number(orderRows[0]?.revenue ?? 0),
    lowStock: lowStockRows,
    recentOrders: recentRows,
  };
}
