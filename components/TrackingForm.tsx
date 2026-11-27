"use client";

import { useActionState } from "react";
import { trackOrderAction } from "@/app/actions/tracking";
import { money } from "@/lib/format";
import { OrderTimeline } from "./OrderTimeline";
import { StatusBadge } from "./StatusBadge";

export function TrackingForm() {
  const [state, action, pending] = useActionState(trackOrderAction, undefined);

  return (
    <div>
      <form action={action} className="grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:grid-cols-2">
        {state?.error && (
          <p role="alert" className="sm:col-span-2 rounded-lg bg-[var(--danger-bg)] px-4 py-3 text-sm font-semibold text-[var(--danger-ink)]">
            {state.error}
          </p>
        )}
        <div>
          <label htmlFor="trackingNumber" className="block text-sm font-bold">Tracking number</label>
          <input id="trackingNumber" name="trackingNumber" required placeholder="PRV-XXXXXX-1" className="mt-1 w-full rounded-xl border border-[var(--border-strong)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-bold">Email used for the order</label>
          <input id="email" name="email" type="email" required placeholder="you@example.com" className="mt-1 w-full rounded-xl border border-[var(--border-strong)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
        </div>
        <button type="submit" disabled={pending} className="rounded-xl bg-[var(--brand)] px-6 py-3 font-bold text-white hover:bg-[var(--accent)] disabled:opacity-60 sm:col-span-2">
          {pending ? "Tracking..." : "Track order"}
        </button>
      </form>

      {state?.order && (
        <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-[var(--muted)]">Order #{state.order.id}</p>
              <h2 className="text-2xl font-extrabold">{state.order.tracking_number}</h2>
            </div>
            <StatusBadge status={state.order.status} />
          </div>
          <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <p><span className="font-bold">Courier:</span> {state.order.courier}</p>
            <p><span className="font-bold">Payment:</span> Cash on Delivery</p>
            <p><span className="font-bold">Total:</span> {money(state.order.total)}</p>
            <p><span className="font-bold">Deliver to:</span> {state.order.recipient_name}</p>
          </div>
          <h3 className="mt-6 text-lg font-extrabold">Tracking history</h3>
          <OrderTimeline events={state.events ?? []} />
        </div>
      )}
    </div>
  );
}
