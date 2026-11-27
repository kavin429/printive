"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { placeOrderAction } from "@/app/actions/orders";
import { money } from "@/lib/format";
import type { SessionUser } from "@/lib/types";
import { useCart } from "./CartProvider";

export function CheckoutForm({ user }: { user: SessionUser }) {
  const [state, action, pending] = useActionState(placeOrderAction, undefined);
  const { items, total, clear } = useCart();
  const router = useRouter();

  useEffect(() => {
    if (state?.orderId) {
      clear();
      router.push(`/orders/${state.orderId}`);
    }
  }, [state, clear, router]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <form action={action} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
        <input type="hidden" name="items" value={JSON.stringify(items)} />
        {state?.error && (
          <p role="alert" className="mb-4 rounded-lg bg-[var(--danger-bg)] px-4 py-3 text-sm font-semibold text-[var(--danger-ink)]">
            {state.error}
          </p>
        )}
        <h2 className="text-xl font-extrabold">Delivery details</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label htmlFor="recipientName" className="block text-sm font-bold">Recipient name</label>
            <input id="recipientName" name="recipientName" required defaultValue={user.name} className="mt-1 w-full rounded-xl border border-[var(--border-strong)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-bold">Phone number</label>
            <input id="phone" name="phone" required placeholder="0771234567" className="mt-1 w-full rounded-xl border border-[var(--border-strong)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
          </div>
          <div>
            <label htmlFor="address" className="block text-sm font-bold">Full delivery address</label>
            <textarea id="address" name="address" rows={3} required placeholder="No. 12, Street, City" className="mt-1 w-full rounded-xl border border-[var(--border-strong)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
          </div>
          <div>
            <label htmlFor="note" className="block text-sm font-bold">Delivery note (optional)</label>
            <textarea id="note" name="note" rows={2} className="mt-1 w-full rounded-xl border border-[var(--border-strong)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
          </div>
        </div>

        <div className="mt-6 rounded-xl border-2 border-[var(--lime)] bg-[var(--lime-panel)] p-4">
          <p className="font-extrabold text-[var(--brand)]">Cash on Delivery</p>
          <p className="mt-1 text-sm text-[var(--brand)]">
            Pay in cash when your parcel arrives. No card or online payment is needed.
          </p>
        </div>

        <button
          type="submit"
          disabled={pending || items.length === 0}
          className="mt-6 w-full rounded-xl bg-[var(--brand)] px-6 py-3 font-bold text-white transition hover:bg-[var(--accent)] disabled:opacity-50"
        >
          {pending ? "Placing order..." : `Place order · ${money(total)}`}
        </button>
      </form>

      <aside className="h-fit rounded-2xl bg-[var(--panel)] p-6">
        <h2 className="text-xl font-extrabold">Your order</h2>
        {items.length === 0 ? (
          <p className="mt-3 text-sm">Your cart is empty. <Link href="/shop" className="font-bold text-[var(--accent)]">Browse products</Link>.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li key={item.productId} className="flex justify-between gap-3 border-b border-[var(--border)] pb-3 text-sm">
                <span>{item.name} <span className="text-[var(--accent)]">× {item.qty}</span></span>
                <span className="font-bold">{money(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 flex justify-between text-lg font-extrabold">
          <span>Total to pay on delivery</span>
          <span>{money(total)}</span>
        </div>
        <p className="mt-4 text-xs text-[var(--brand)]">Orders are handed to Printive Courier and can be tracked online.</p>
      </aside>
    </div>
  );
}
