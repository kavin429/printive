"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import type { Product } from "@/lib/types";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      disabled={product.stock === 0}
      onClick={() => {
        addItem({
          productId: product.id,
          name: product.name,
          price: Number(product.price),
          image: product.image,
          qty: 1,
        });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1500);
      }}
      className="mt-3 w-full rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-bold text-white transition hover:bg-[var(--accent)] disabled:cursor-not-allowed disabled:bg-[var(--control-bg)]"
    >
      {product.stock === 0 ? "Out of stock" : added ? "Added to cart ✓" : "Add to cart"}
    </button>
  );
}
