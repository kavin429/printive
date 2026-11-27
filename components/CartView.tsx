"use client";

import Image from "next/image";
import Link from "next/link";
import { money } from "@/lib/format";
import { useCart } from "./CartProvider";

export function CartView() {
  const { items, total, setQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-2xl bg-[var(--panel)] p-10 text-center">
        <h2 className="text-2xl font-extrabold">Your cart is empty</h2>
        <p className="mt-2 text-sm text-[var(--muted)]">Browse the store and add something you love.</p>
        <Link href="/shop" className="mt-5 inline-block rounded-xl bg-[var(--brand)] px-6 py-3 font-bold text-white">
          Shop products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.productId} className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <Image src={item.image || "/hero.jpg"} alt="" width={90} height={70} className="rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <h2 className="truncate font-extrabold">{item.name}</h2>
              <p className="text-sm text-[var(--muted)]">{money(item.price)} each</p>
              <div className="mt-2 flex items-center gap-2">
                <button type="button" onClick={() => setQuantity(item.productId, item.qty - 1)} className="h-7 w-7 rounded-lg bg-[var(--divider)] font-bold" aria-label={`Decrease ${item.name}`}>−</button>
                <span className="w-8 text-center text-sm font-bold">{item.qty}</span>
                <button type="button" onClick={() => setQuantity(item.productId, item.qty + 1)} className="h-7 w-7 rounded-lg bg-[var(--divider)] font-bold" aria-label={`Increase ${item.name}`}>+</button>
              </div>
            </div>
            <div className="text-right">
              <p className="font-black">{money(item.price * item.qty)}</p>
              <button type="button" onClick={() => removeItem(item.productId)} className="mt-2 text-xs font-bold text-[var(--danger-ink)] hover:underline">Remove</button>
            </div>
          </li>
        ))}
      </ul>
      <aside className="h-fit rounded-2xl bg-[var(--panel)] p-6">
        <h2 className="text-xl font-extrabold">Summary</h2>
        <div className="mt-4 flex justify-between text-lg font-black">
          <span>Total</span>
          <span>{money(total)}</span>
        </div>
        <p className="mt-2 text-sm text-[var(--muted)]">Pay cash when your order is delivered. No online payment needed.</p>
        <Link href="/checkout" className="mt-5 block rounded-xl bg-[var(--lime)] px-6 py-3 text-center font-bold text-[var(--ink)] hover:brightness-95">
          Continue to checkout
        </Link>
      </aside>
    </div>
  );
}
