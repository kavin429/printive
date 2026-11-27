import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutForm } from "@/components/CheckoutForm";
import { requireCustomer } from "@/lib/auth";

export const metadata: Metadata = { title: "Checkout — Printive" };
export const instant = false;

async function CheckoutContent() {
  const user = await requireCustomer();
  return <CheckoutForm user={{ id: user.id, name: user.name, email: user.email, role: user.role }} />;
}

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-10">
      <h1 className="text-4xl font-black">Checkout</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">Cash on Delivery — no payment gateway, no card details.</p>
      <div className="mt-8">
        <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading checkout...</p>}>
          <CheckoutContent />
        </Suspense>
      </div>
    </div>
  );
}
