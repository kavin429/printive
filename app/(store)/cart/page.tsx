import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = { title: "Cart — Printive" };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-10">
      <h1 className="text-4xl font-black">Your cart</h1>
      <div className="mt-8">
        <CartView />
      </div>
    </div>
  );
}
