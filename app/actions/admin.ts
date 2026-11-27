"use server";

import { revalidatePath } from "next/cache";
import { createSession, hashPassword, requireAdmin, verifyPassword } from "@/lib/auth";
import { execute, query } from "@/lib/db";
import { getUserByEmail } from "@/lib/data";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/types";

export type AdminState = { ok?: boolean; message?: string; error?: string } | undefined;

function refreshStoreData() {
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/categories");
  revalidatePath("/categories/[slug]", "page");
  revalidatePath("/templates");
  revalidatePath("/custom-orders");
  revalidatePath("/profile");
  revalidatePath("/admin");
  revalidatePath("/admin/customers");
  revalidatePath("/admin/stock");
  revalidatePath("/admin/products");
  revalidatePath("/admin/categories");
  revalidatePath("/admin/templates");
  revalidatePath("/admin/orders");
}

function slugify(value: string) {
  return (
    value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "category"
  );
}

async function uniqueSlug(value: string, excludeId?: number) {
  const base = slugify(value);
  let candidate = base;
  let suffix = 2;

  while (true) {
    const rows = await query<Array<{ id: number }>>(
      excludeId
        ? "SELECT id FROM categories WHERE slug = ? AND id <> ?"
        : "SELECT id FROM categories WHERE slug = ?",
      excludeId ? [candidate, excludeId] : [candidate],
    );
    if (rows.length === 0) return candidate;
    candidate = `${base}-${suffix++}`;
  }
}

async function resolveCategoryId(value: string) {
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) return null;
  const rows = await query<Array<{ id: number; name: string }>>("SELECT id, name FROM categories WHERE id = ? AND active = 1", [id]);
  return rows[0] ?? null;
}

async function resolveTemplateId(value: string) {
  if (!value) return null;
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) return null;
  const rows = await query<Array<{ id: number; name: string }>>("SELECT id, name FROM templates WHERE id = ? AND active = 1", [id]);
  return rows[0] ?? null;
}

export async function addProductAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = Number(formData.get("price"));
  const stock = Number(formData.get("stock"));
  const image = String(formData.get("image") ?? "").trim();

  if (!name) return { error: "Product name is required." };
  if (!Number.isFinite(price) || price < 0) return { error: "Enter a valid fixed price." };
  if (!Number.isInteger(stock) || stock < 0) return { error: "Enter a valid stock quantity." };

  let category;
  let template;
  try {
    category = await resolveCategoryId(String(formData.get("categoryId") ?? ""));
    template = await resolveTemplateId(String(formData.get("templateId") ?? ""));
  } catch {
    return { error: "Could not load categories and templates. Please try again." };
  }
  if (!category) return { error: "Choose an active category." };
  if (String(formData.get("templateId") ?? "") && !template) return { error: "Choose a valid active template." };

  try {
    await execute(
      `INSERT INTO products (name, category, category_id, template_id, description, price, stock, image)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, category.name, category.id, template?.id ?? null, description || null, price, stock, image || null],
    );
  } catch {
    return { error: "Could not add the product." };
  }

  refreshStoreData();
  return { ok: true, message: `${name} added to ${category.name}.` };
}

export async function updateProductAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = Number(formData.get("price"));
  const stock = Number(formData.get("stock"));
  const image = String(formData.get("image") ?? "").trim();
  const active = formData.get("active") === "on" ? 1 : 0;

  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid product." };
  if (!name) return { error: "Product name is required." };
  if (!Number.isFinite(price) || price < 0) return { error: "Enter a valid fixed price." };
  if (!Number.isInteger(stock) || stock < 0) return { error: "Enter a valid stock quantity." };

  let category;
  let template;
  try {
    category = await resolveCategoryId(String(formData.get("categoryId") ?? ""));
    template = await resolveTemplateId(String(formData.get("templateId") ?? ""));
  } catch {
    return { error: "Could not load categories and templates. Please try again." };
  }
  if (!category) return { error: "Choose an active category." };
  if (String(formData.get("templateId") ?? "") && !template) return { error: "Choose a valid active template." };

  try {
    const result = await execute(
      `UPDATE products SET name = ?, category = ?, category_id = ?, template_id = ?, description = ?,
       price = ?, stock = ?, image = ?, active = ? WHERE id = ?`,
      [name, category.name, category.id, template?.id ?? null, description || null, price, stock, image || null, active, id],
    );
    if (result.affectedRows === 0) return { error: "Product not found." };
  } catch {
    return { error: "Could not update the product." };
  }

  refreshStoreData();
  return { ok: true, message: `${name} updated.` };
}

export async function setProductActiveAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const active = formData.get("active") === "1" ? 1 : 0;
  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid product." };

  try {
    const result = await execute("UPDATE products SET active = ? WHERE id = ?", [active, id]);
    if (result.affectedRows === 0) return { error: "Product not found." };
  } catch {
    return { error: "Could not change product visibility." };
  }

  refreshStoreData();
  return { ok: true, message: active ? "Product shown in the shop." : "Product hidden from the shop." };
}

export async function updateStockAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const stock = Number(formData.get("stock"));
  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid product." };
  if (!Number.isInteger(stock) || stock < 0) return { error: "Enter a valid stock quantity." };

  try {
    const result = await execute("UPDATE products SET stock = ? WHERE id = ?", [stock, id]);
    if (result.affectedRows === 0) return { error: "Product not found." };
  } catch {
    return { error: "Could not update stock." };
  }

  refreshStoreData();
  return { ok: true, message: "Stock updated." };
}

export async function updateOrderStatusAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const status = String(formData.get("status") ?? "") as OrderStatus;
  const location = String(formData.get("location") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();

  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid order." };
  if (!ORDER_STATUSES.includes(status)) return { error: "Choose a valid status." };

  try {
    const existing = await query<Array<{ id: number }>>("SELECT id FROM orders WHERE id = ?", [id]);
    if (!existing.length) return { error: "Order not found." };

    await execute("UPDATE orders SET status = ? WHERE id = ?", [status, id]);
    await execute(
      "INSERT INTO tracking_events (order_id, status, location, note) VALUES (?, ?, ?, ?)",
      [id, status, location || null, note || `Order status changed to ${status}.`],
    );
  } catch {
    return { error: "Could not update the order." };
  }

  refreshStoreData();
  revalidatePath(`/admin/orders/${id}`);
  revalidatePath(`/orders/${id}`);
  return { ok: true, message: `Order #${id} is now ${status}.` };
}

export async function addTrackingEventAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const status = String(formData.get("status") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const note = String(formData.get("note") ?? "").trim();

  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid order." };
  if (!status) return { error: "Enter a status for this update." };

  try {
    await execute("INSERT INTO tracking_events (order_id, status, location, note) VALUES (?, ?, ?, ?)", [
      id,
      status,
      location || null,
      note || null,
    ]);
  } catch {
    return { error: "Could not add the tracking update." };
  }

  refreshStoreData();
  revalidatePath(`/admin/orders/${id}`);
  revalidatePath(`/orders/${id}`);
  return { ok: true, message: "Tracking update added." };
}

export async function updateAdminAccountAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  const admin = await requireAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const currentPassword = String(formData.get("currentPassword") ?? "");
  const newPassword = String(formData.get("newPassword") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (!name) return { error: "Admin name is required." };

  const wantsPasswordChange = Boolean(currentPassword || newPassword || confirmPassword);
  let passwordHash: string | undefined;

  if (wantsPasswordChange) {
    if (!currentPassword) return { error: "Enter your current password." };
    if (newPassword.length < 8) return { error: "New password must be at least 8 characters." };
    if (newPassword !== confirmPassword) return { error: "The new passwords do not match." };

    let stored: Awaited<ReturnType<typeof getUserByEmail>>;
    try {
      stored = await getUserByEmail(admin.email);
    } catch {
      return { error: "Could not verify your current password. Please try again." };
    }

    if (!stored || !verifyPassword(currentPassword, stored.password_hash ?? "")) {
      return { error: "Your current password is incorrect." };
    }

    passwordHash = hashPassword(newPassword);
  }

  try {
    await execute(
      passwordHash
        ? "UPDATE users SET name = ?, phone = ?, address = ?, password_hash = ? WHERE id = ? AND role = 'admin'"
        : "UPDATE users SET name = ?, phone = ?, address = ? WHERE id = ? AND role = 'admin'",
      passwordHash ? [name, phone || null, address || null, passwordHash, admin.id] : [name, phone || null, address || null, admin.id],
    );
  } catch {
    return { error: "Could not save your account details." };
  }

  await createSession({ id: admin.id, name, email: admin.email, role: "admin" });
  refreshStoreData();
  revalidatePath("/admin/account");
  return { ok: true, message: passwordHash ? "Account and password updated." : "Account details updated." };
}

export async function addCategoryAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const image = String(formData.get("image") ?? "").trim();
  if (!name) return { error: "Category name is required." };

  let slug;
  try {
    slug = await uniqueSlug(String(formData.get("slug") ?? "") || name);
  } catch {
    return { error: "Could not create a unique category link. Please try again." };
  }

  try {
    await execute("INSERT INTO categories (name, slug, description, image) VALUES (?, ?, ?, ?)", [
      name,
      slug,
      description || null,
      image || null,
    ]);
  } catch {
    return { error: "Could not add the category." };
  }

  refreshStoreData();
  return { ok: true, message: `${name} added.` };
}

export async function updateCategoryAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const image = String(formData.get("image") ?? "").trim();
  const active = formData.get("active") === "on" ? 1 : 0;
  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid category." };
  if (!name) return { error: "Category name is required." };

  let slug;
  try {
    slug = await uniqueSlug(String(formData.get("slug") ?? "") || name, id);
  } catch {
    return { error: "Could not update the category link. Please try again." };
  }

  try {
    const result = await execute(
      "UPDATE categories SET name = ?, slug = ?, description = ?, image = ?, active = ? WHERE id = ?",
      [name, slug, description || null, image || null, active, id],
    );
    if (result.affectedRows === 0) return { error: "Category not found." };
  } catch {
    return { error: "Could not update the category." };
  }

  refreshStoreData();
  return { ok: true, message: `${name} updated.` };
}

export async function setCategoryActiveAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const active = formData.get("active") === "1" ? 1 : 0;
  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid category." };

  try {
    const result = await execute("UPDATE categories SET active = ? WHERE id = ?", [active, id]);
    if (result.affectedRows === 0) return { error: "Category not found." };
  } catch {
    return { error: "Could not change category visibility." };
  }

  refreshStoreData();
  return { ok: true, message: active ? "Category shown in the store." : "Category hidden from the store." };
}

export async function addTemplateAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const image = String(formData.get("image") ?? "").trim();
  const price = Number(formData.get("price"));
  if (!name) return { error: "Template name is required." };
  if (!Number.isFinite(price) || price < 0) return { error: "Enter a valid fixed price." };

  let category;
  try {
    category = await resolveCategoryId(String(formData.get("categoryId") ?? ""));
  } catch {
    return { error: "Could not load categories. Please try again." };
  }
  if (!category) return { error: "Choose an active category." };

  try {
    await execute(
      "INSERT INTO templates (name, category_id, description, price, image) VALUES (?, ?, ?, ?, ?)",
      [name, category.id, description || null, price, image || null],
    );
  } catch {
    return { error: "Could not add the template." };
  }

  refreshStoreData();
  return { ok: true, message: `${name} added.` };
}

export async function updateTemplateAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const image = String(formData.get("image") ?? "").trim();
  const price = Number(formData.get("price"));
  const active = formData.get("active") === "on" ? 1 : 0;
  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid template." };
  if (!name) return { error: "Template name is required." };
  if (!Number.isFinite(price) || price < 0) return { error: "Enter a valid fixed price." };

  let category;
  try {
    category = await resolveCategoryId(String(formData.get("categoryId") ?? ""));
  } catch {
    return { error: "Could not load categories. Please try again." };
  }
  if (!category) return { error: "Choose an active category." };

  try {
    const result = await execute(
      `UPDATE templates SET name = ?, category_id = ?, description = ?, price = ?, image = ?, active = ?
       WHERE id = ?`,
      [name, category.id, description || null, price, image || null, active, id],
    );
    if (result.affectedRows === 0) return { error: "Template not found." };
  } catch {
    return { error: "Could not update the template." };
  }

  refreshStoreData();
  return { ok: true, message: `${name} updated.` };
}

export async function setTemplateActiveAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  const active = formData.get("active") === "1" ? 1 : 0;
  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid template." };

  try {
    const result = await execute("UPDATE templates SET active = ? WHERE id = ?", [active, id]);
    if (result.affectedRows === 0) return { error: "Template not found." };
  } catch {
    return { error: "Could not change template visibility." };
  }

  refreshStoreData();
  return { ok: true, message: active ? "Template shown in the store." : "Template hidden from the store." };
}

export async function deleteCategoryAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid category." };

  try {
    const templateRows = await query<Array<{ count: number }>>(
      "SELECT COUNT(*) AS count FROM templates WHERE category_id = ?",
      [id],
    );
    const productRows = await query<Array<{ count: number }>>(
      "SELECT COUNT(*) AS count FROM products WHERE category_id = ?",
      [id],
    );
    if (Number(templateRows[0]?.count ?? 0) > 0 || Number(productRows[0]?.count ?? 0) > 0) {
      return { error: "Remove this category's templates and products first." };
    }

    const result = await execute("DELETE FROM categories WHERE id = ?", [id]);
    if (result.affectedRows === 0) return { error: "Category not found." };
  } catch {
    return { error: "Could not delete the category." };
  }

  refreshStoreData();
  return { ok: true, message: "Category deleted." };
}

export async function deleteTemplateAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid template." };

  try {
    const productRows = await query<Array<{ count: number }>>(
      "SELECT COUNT(*) AS count FROM products WHERE template_id = ?",
      [id],
    );
    if (Number(productRows[0]?.count ?? 0) > 0) {
      return { error: "Remove products using this template first." };
    }

    const result = await execute("DELETE FROM templates WHERE id = ?", [id]);
    if (result.affectedRows === 0) return { error: "Template not found." };
  } catch {
    return { error: "Could not delete the template." };
  }

  refreshStoreData();
  return { ok: true, message: "Template deleted." };
}

export async function deleteProductAction(_state: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return { error: "Invalid product." };

  try {
    const itemRows = await query<Array<{ count: number }>>(
      "SELECT COUNT(*) AS count FROM order_items WHERE product_id = ?",
      [id],
    );
    if (Number(itemRows[0]?.count ?? 0) > 0) {
      return { error: "This product has order history and cannot be deleted." };
    }

    const result = await execute("DELETE FROM products WHERE id = ?", [id]);
    if (result.affectedRows === 0) return { error: "Product not found." };
  } catch {
    return { error: "Could not delete the product." };
  }

  refreshStoreData();
  return { ok: true, message: "Product deleted." };
}
