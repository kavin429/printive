import { Suspense, type ReactNode } from "react";
import { AdminNav } from "@/components/AdminNav";
import { requireAdmin } from "@/lib/auth";

async function AdminShell({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();

  return (
    <div className="min-h-[70vh] bg-[var(--canvas)] text-[var(--ink)] pt-16 lg:pt-0 lg:pl-64">
      <AdminNav adminName={admin.name} />
      <header className="border-b border-[var(--border)] bg-[var(--surface)] px-6 py-4">
        <p className="font-bold">Admin Panel</p>
        <p className="text-xs text-[var(--muted)]">Categories · Templates · Products · Orders · Cash on Delivery</p>
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-[70vh] bg-[var(--canvas)] p-10 text-sm text-[var(--muted)]">Loading admin panel...</div>}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
