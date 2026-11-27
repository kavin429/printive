import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = { title: "Sign in — Printive" };

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-sm">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">Welcome back</p>
        <h1 className="mt-2 text-3xl font-black">Sign in to Printive</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          One login for everyone. Admins go straight to the dashboard; customers continue shopping.
        </p>
        <LoginForm />
      </div>
    </div>
  );
}
