import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { requireCustomer } from "@/lib/auth";
import { getCustomerOrders, getUserById } from "@/lib/data";
import { dateLabel, money } from "@/lib/format";

export const metadata: Metadata = { title: "My Profile — Printive" };
export const instant = false;

async function ProfileContent() {
  const session = await requireCustomer();

  let customer = null;
  let orders: Awaited<ReturnType<typeof getCustomerOrders>> = [];
  try {
    customer = await getUserById(session.id);
    orders = await getCustomerOrders(session.id);
  } catch {
    return (
      <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">
        Cannot load your profile right now. Check that MySQL is running in XAMPP.
      </p>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <section className="h-fit rounded-2xl bg-[var(--panel)] p-6">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">My profile</p>
        <h2 className="mt-2 text-2xl font-black">{customer?.name ?? session.name}</h2>
        <dl className="mt-5 space-y-3 text-sm">
          <div><dt className="font-bold">Email</dt><dd className="break-all">{customer?.email ?? session.email}</dd></div>
          <div><dt className="font-bold">Phone</dt><dd>{customer?.phone || "Not provided"}</dd></div>
          <div><dt className="font-bold">Address</dt><dd>{customer?.address || "Not provided"}</dd></div>
          <div><dt className="font-bold">Member since</dt><dd>{customer?.created_at ? dateLabel(customer.created_at) : "—"}</dd></div>
        </dl>
        <p className="mt-6 rounded-xl bg-[var(--surface)] p-3 text-xs font-semibold text-[var(--brand)]">
          Customer accounts can order online and pay cash on delivery.
        </p>
      </section>

      <section id="orders">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">My orders</p>
            <h2 className="mt-2 text-2xl font-black">Order history</h2>
          </div>
          <Link href="/track" className="text-sm font-bold text-[var(--accent)] hover:underline">Track with a tracking number →</Link>
        </div>

        {orders.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-[var(--panel)] p-6 text-sm text-[var(--muted)]">
            You have no orders yet. <Link href="/shop" className="font-bold text-[var(--accent)]">Start shopping</Link>.
          </p>
        ) : (
          <ul className="mt-6 space-y-4">
            {orders.map((order) => (
              <li key={order.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-extrabold">Order #{order.id}</p>
                    <p className="text-xs text-[var(--muted)]">{dateLabel(order.placed_at)}</p>
                  </div>
                  <StatusBadge status={order.status} />
                </div>
                <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                  <p><span className="font-bold">Tracking:</span> {order.tracking_number ?? "Pending"}</p>
                  <p><span className="font-bold">Courier:</span> {order.courier}</p>
                  <p><span className="font-bold">Payment:</span> Cash on Delivery</p>
                  <p><span className="font-bold">Total:</span> {money(order.total)}</p>
                </div>
                <Link href={`/orders/${order.id}`} className="mt-4 inline-block text-sm font-bold text-[var(--accent)] hover:underline">
                  View order &amp; tracking timeline →
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-10">
      <h1 className="text-4xl font-black">My Account</h1>
      <div className="mt-8">
        <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading your profile...</p>}>
          <ProfileContent />
        </Suspense>
      </div>
    </div>
  );
}
