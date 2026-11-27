import type { Metadata } from "next";
import { TrackingForm } from "@/components/TrackingForm";

export const metadata: Metadata = { title: "Track order — Printive" };

export default function TrackPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-10">
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">Courier tracking</p>
      <h1 className="mt-2 text-4xl font-black">Track your order</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Enter the tracking number from your order confirmation and the email you used to order.
      </p>
      <div className="mt-8">
        <TrackingForm />
      </div>
    </div>
  );
}
