import type { Metadata } from "next";
import { RegisterForm } from "@/components/RegisterForm";

export const metadata: Metadata = { title: "Create account — Printive" };

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-sm">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">Customer account</p>
        <h1 className="mt-2 text-3xl font-black">Create your account</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">Order prints, choose cash on delivery and track every parcel.</p>
        <RegisterForm />
      </div>
    </div>
  );
}
