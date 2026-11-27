import Link from "next/link";
import { Suspense } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { getDashboardStats } from "@/lib/data";
import { dateLabel, money } from "@/lib/format";

export const instant = false;

async function DashboardContent() {
  let stats: Awaited<ReturnType<typeof getDashboardStats>>;
  try {
    stats = await getDashboardStats();
  } catch {
    return <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">Cannot read the database. Start MySQL in XAMPP and import database/printive.sql.</p>;
  }

  const cards = [
    ["Customers", String(stats.customers), "/admin/customers"],
    ["Products", String(stats.products), "/admin/products"],
    ["Stock units", String(stats.stockUnits), "/admin/products"],
    ["Orders", String(stats.orders), "/admin/orders"],
    ["COD revenue", money(stats.revenue), "/admin/orders"],
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black">Overview</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">Everything happening in your Printive store.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map(([label, value, href]) => (
          <Link key={label} href={href} className="rounded-2xl bg-[var(--surface)] p-5 shadow-sm transition hover:-translate-y-0.5">
            <p className="text-xs font-bold uppercase tracking-wide text-[var(--accent)]">{label}</p>
            <p className="mt-2 text-2xl font-black">{value}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl bg-[var(--surface)] p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold">Recent orders</h2>
            <Link href="/admin/orders" className="text-sm font-bold text-[var(--accent)]">View all →</Link>
          </div>
          {stats.recentOrders.length === 0 ? (
            <p className="mt-4 text-sm text-[var(--muted)]">No orders yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-[var(--divider)]">
              {stats.recentOrders.map((order) => (
                <li key={order.id} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <Link href={`/admin/orders/${order.id}`} className="font-bold hover:underline">Order #{order.id}</Link>
                    <p className="text-xs text-[var(--muted)]">{order.customer_name} · {dateLabel(order.placed_at)}</p>
                  </div>
                  <div className="text-right">
                    <StatusBadge status={order.status} />
                    <p className="mt-1 text-xs font-bold">{money(order.total)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl bg-[var(--surface)] p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold">Low stock</h2>
            <Link href="/admin/products" className="text-sm font-bold text-[var(--accent)]">Manage products →</Link>
          </div>
          {stats.lowStock.length === 0 ? (
            <p className="mt-4 text-sm text-[var(--muted)]">
              {stats.products === 0 ? "No products yet. Add stock to get started." : "All products have more than 10 units."}
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[var(--divider)]">
              {stats.lowStock.map((product) => (
                <li key={product.id} className="flex items-center justify-between py-3 text-sm">
                  <span className="font-semibold">{product.name}</span>
                  <span className="font-black text-[var(--danger-ink)]">{product.stock} left</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading overview...</p>}>
      <DashboardContent />
    </Suspense>
  );
}
