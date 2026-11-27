import Link from "next/link";
import { Suspense } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { getOrders } from "@/lib/data";
import { dateLabel, money } from "@/lib/format";
import { ORDER_STATUSES } from "@/lib/types";

export const instant = false;

async function OrdersTable({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  let orders: Awaited<ReturnType<typeof getOrders>>;
  try {
    orders = await getOrders(status);
  } catch {
    return <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">Could not load orders.</p>;
  }

  if (orders.length === 0) return <p className="text-sm text-[var(--muted)]">No orders for this filter yet.</p>;

  return (
    <div className="overflow-x-auto rounded-2xl bg-[var(--surface)] shadow-sm">
      <table className="w-full min-w-[820px] text-left text-sm">
        <thead className="bg-[var(--panel)] text-xs uppercase text-[var(--accent)]">
          <tr>
            <th className="px-4 py-3">Order</th>
            <th className="px-4 py-3">Customer</th>
            <th className="px-4 py-3">Items</th>
            <th className="px-4 py-3">Total (COD)</th>
            <th className="px-4 py-3">Tracking</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--divider)]">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-[var(--hover-bg)]">
              <td className="px-4 py-3">
                <Link href={`/admin/orders/${order.id}`} className="font-bold hover:underline">#{order.id}</Link>
                <p className="text-xs text-[var(--muted)]">{dateLabel(order.placed_at)}</p>
              </td>
              <td className="px-4 py-3">
                <p className="font-semibold">{order.customer_name}</p>
                <p className="text-xs text-[var(--muted)]">{order.customer_email}</p>
              </td>
              <td className="px-4 py-3">{order.item_count ?? "—"}</td>
              <td className="px-4 py-3 font-bold">{money(order.total)}</td>
              <td className="px-4 py-3 text-xs">{order.tracking_number ?? "—"}</td>
              <td className="px-4 py-3"><StatusBadge status={order.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function OrdersPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">Orders</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">All cash-on-delivery orders with courier tracking.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Link href="/admin/orders" className="rounded-full bg-[var(--brand)] px-4 py-2 text-xs font-bold text-white">All</Link>
        {ORDER_STATUSES.map((status) => (
          <Link key={status} href={`/admin/orders?status=${encodeURIComponent(status)}`} className="rounded-full bg-[var(--surface)] px-4 py-2 text-xs font-bold hover:bg-[var(--divider)]">
            {status}
          </Link>
        ))}
      </div>
      <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading orders...</p>}>
        <OrdersTable searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
