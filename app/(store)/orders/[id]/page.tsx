import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OrderTimeline } from "@/components/OrderTimeline";
import { StatusBadge } from "@/components/StatusBadge";
import { requireUser } from "@/lib/auth";
import { getOrderById, getOrderItems, getTrackingEvents } from "@/lib/data";
import { dateLabel, money } from "@/lib/format";

export const metadata: Metadata = { title: "Order details — Printive" };
export const instant = false;

async function OrderContent({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const orderId = Number(id);
  if (!Number.isInteger(orderId) || orderId <= 0) notFound();

  let order;
  let items;
  let events;
  try {
    order = await getOrderById(orderId);
  } catch {
    return <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">Could not load this order right now.</p>;
  }
  if (!order) notFound();
  if (user.role === "customer" && order.customer_id !== user.id) notFound();

  try {
    items = await getOrderItems(orderId);
    events = await getTrackingEvents(orderId);
  } catch {
    return <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">Could not load this order right now.</p>;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-black">Order #{order.id}</h2>
          <StatusBadge status={order.status} />
        </div>
        <p className="mt-1 text-sm text-[var(--muted)]">Placed {dateLabel(order.placed_at)}</p>

        <div className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
          <p><span className="font-bold">Tracking number:</span> {order.tracking_number ?? "—"}</p>
          <p><span className="font-bold">Courier:</span> {order.courier}</p>
          <p><span className="font-bold">Payment:</span> Cash on Delivery</p>
          <p><span className="font-bold">Total:</span> {money(order.total)}</p>
          <p className="sm:col-span-2"><span className="font-bold">Deliver to:</span> {order.recipient_name}, {order.phone}, {order.address}</p>
          {order.note && <p className="sm:col-span-2"><span className="font-bold">Note:</span> {order.note}</p>}
        </div>

        <h3 className="mt-6 text-lg font-extrabold">Items</h3>
        <ul className="mt-2 divide-y divide-[var(--divider)] text-sm">
          {items.map((item) => (
            <li key={item.id} className="flex justify-between py-2">
              <span>{item.name} × {item.qty}</span>
              <span className="font-bold">{money(Number(item.price) * item.qty)}</span>
            </li>
          ))}
        </ul>
        <Link href="/profile" className="mt-6 inline-block text-sm font-bold text-[var(--accent)] hover:underline">← Back to my profile</Link>
      </section>

      <section className="rounded-2xl bg-[var(--panel)] p-6">
        <h2 className="text-2xl font-black">Courier tracking</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">Updates added by the Printive team as your parcel moves.</p>
        <OrderTimeline events={events} />
      </section>
    </div>
  );
}

export default function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-10">
      <h1 className="text-4xl font-black">Order details</h1>
      <div className="mt-8">
        <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading order...</p>}>
          <OrderContent params={params} />
        </Suspense>
      </div>
    </div>
  );
}
