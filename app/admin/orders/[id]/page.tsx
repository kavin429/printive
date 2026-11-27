import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OrderStatusForm, TrackingEventForm } from "@/components/admin/Forms";
import { OrderTimeline } from "@/components/OrderTimeline";
import { StatusBadge } from "@/components/StatusBadge";
import { getOrderById, getOrderItems, getTrackingEvents } from "@/lib/data";
import { dateLabel, money } from "@/lib/format";

export const instant = false;

async function OrderDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const orderId = Number(id);
  if (!Number.isInteger(orderId) || orderId <= 0) notFound();

  let order;
  try {
    order = await getOrderById(orderId);
  } catch {
    return <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">Could not load this order.</p>;
  }
  if (!order) notFound();

  const [items, events] = await Promise.all([getOrderItems(orderId), getTrackingEvents(orderId)]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/admin/orders" className="text-sm font-bold text-[var(--accent)]">← All orders</Link>
          <h1 className="mt-1 text-3xl font-black">Order #{order.id}</h1>
          <p className="text-sm text-[var(--muted)]">Placed {dateLabel(order.placed_at)}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl bg-[var(--surface)] p-6 shadow-sm">
          <h2 className="text-xl font-extrabold">Order details</h2>
          <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <p><span className="font-bold">Customer:</span> {order.customer_name}</p>
            <p><span className="font-bold">Email:</span> {order.customer_email}</p>
            <p><span className="font-bold">Tracking:</span> {order.tracking_number ?? "—"}</p>
            <p><span className="font-bold">Courier:</span> {order.courier}</p>
            <p><span className="font-bold">Payment:</span> Cash on Delivery</p>
            <p><span className="font-bold">Total:</span> {money(order.total)}</p>
            <p className="sm:col-span-2"><span className="font-bold">Deliver to:</span> {order.recipient_name}, {order.phone}, {order.address}</p>
            {order.note && <p className="sm:col-span-2"><span className="font-bold">Note:</span> {order.note}</p>}
          </div>
          <h3 className="mt-6 font-extrabold">Items</h3>
          <ul className="mt-2 divide-y divide-[var(--divider)] text-sm">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between py-2">
                <span>{item.name} × {item.qty}</span>
                <span className="font-bold">{money(Number(item.price) * item.qty)}</span>
              </li>
            ))}
          </ul>
          <Link href={`/orders/${order.id}`} className="mt-4 inline-block text-sm font-bold text-[var(--accent)] hover:underline">View customer tracking page →</Link>
        </section>

        <section className="rounded-2xl bg-[var(--surface)] p-6 shadow-sm">
          <h2 className="text-xl font-extrabold">Update order</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">Changing the status also adds a tracking event.</p>
          <div className="mt-4">
            <OrderStatusForm orderId={order.id} currentStatus={order.status} />
          </div>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl bg-[var(--surface)] p-6 shadow-sm">
          <h2 className="text-xl font-extrabold">Add a tracking update</h2>
          <div className="mt-4">
            <TrackingEventForm orderId={order.id} />
          </div>
        </section>
        <section className="rounded-2xl bg-[var(--panel)] p-6">
          <h2 className="text-xl font-extrabold">Tracking timeline</h2>
          <OrderTimeline events={events} />
        </section>
      </div>
    </div>
  );
}

export default function AdminOrderPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading order...</p>}>
      <OrderDetail params={params} />
    </Suspense>
  );
}
