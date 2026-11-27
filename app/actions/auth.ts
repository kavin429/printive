"use server";

import { revalidatePath } from "next/cache";
import type { ResultSetHeader } from "mysql2";
import { redirect } from "next/navigation";
import { createSession, clearSession, hashPassword, verifyPassword } from "@/lib/auth";
import { query, execute, transaction } from "@/lib/db";
import { getUserByEmail } from "@/lib/data";
import type { Role, SessionUser, UserRow } from "@/lib/types";

export type AuthState = { error?: string } | undefined;

async function bootstrapAdmin(email: string, password: string): Promise<UserRow | null> {
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const envPassword = process.env.ADMIN_PASSWORD;

  if (!envEmail || !envPassword || email !== envEmail || password !== envPassword) return null;

  const name = process.env.ADMIN_NAME?.trim() || "Printive Admin";
  const passwordHash = hashPassword(password);

  return transaction(async (connection) => {
    const [adminRows] = await connection.execute("SELECT COUNT(*) AS count FROM users WHERE role = 'admin'");
    if (Number((adminRows as Array<{ count: number }>)[0]?.count ?? 0) > 0) return null;

    const [emailRows] = await connection.execute("SELECT id FROM users WHERE email = ?", [email]);
    if ((emailRows as Array<{ id: number }>).length > 0) return null;

    const [result] = await connection.execute(
      "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin')",
      [name, email, passwordHash],
    );

    return {
      id: Number((result as ResultSetHeader).insertId),
      name,
      email,
      phone: null,
      address: null,
      password_hash: passwordHash,
      role: "admin" as Role,
    };
  });
}

export async function loginAction(_state: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) return { error: "Enter both your email and password." };

  let user: UserRow | null = null;
  try {
    user = await getUserByEmail(email);
    if (!user) user = await bootstrapAdmin(email, password);
  } catch {
    return { error: "Cannot reach the database. Start MySQL in XAMPP and import database/printive.sql." };
  }

  if (!user || !verifyPassword(password, user.password_hash ?? "")) {
    return { error: "That email or password is incorrect." };
  }

  const sessionUser: SessionUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
  await createSession(sessionUser);
  revalidatePath("/", "layout");

  if (user.role === "admin") redirect("/admin");
  redirect("/");
}

export async function registerAction(_state: AuthState, formData: FormData): Promise<AuthState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phone = String(formData.get("phone") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!name || !email || !password) return { error: "Name, email and password are required." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Enter a valid email address." };
  if (password.length < 6) return { error: "Password must be at least 6 characters." };

  try {
    const existing = await query<Array<{ id: number }>>("SELECT id FROM users WHERE email = ?", [email]);
    if (existing.length) return { error: "An account with that email already exists." };

    await execute(
      "INSERT INTO users (name, email, phone, address, password_hash, role) VALUES (?, ?, ?, ?, ?, 'customer')",
      [name, email, phone || null, address || null, hashPassword(password)],
    );
  } catch {
    return { error: "Could not create your account. Please try again." };
  }

  const rows = await query<UserRow[]>("SELECT id, name, email, role FROM users WHERE email = ?", [email]);
  const created = rows[0];
  if (!created) return { error: "Could not create your account. Please try again." };

  await createSession({ id: created.id, name: created.name, email: created.email, role: created.role });
  revalidatePath("/", "layout");
  redirect("/");
}

export async function logoutAction() {
  await clearSession();
  revalidatePath("/", "layout");
  redirect("/login");
}
