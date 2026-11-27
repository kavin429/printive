import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { AddToCartButton } from "@/components/AddToCartButton";
import { getProducts } from "@/lib/data";
import { money } from "@/lib/format";
import type { Product } from "@/lib/types";

export const metadata: Metadata = { title: "Shop — Printive" };
export const instant = false;

async function ProductGrid() {
  let products: Product[];
  try {
    products = await getProducts();
  } catch {
    return (
      <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">
        Products are unavailable right now. Start MySQL in XAMPP and import database/printive.sql.
      </p>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-8 text-sm text-[var(--muted)]">
        No products yet. The admin can add real products in Admin → Products.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <article key={product.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-sm">
          <Image
            src={product.image || "/hero.jpg"}
            alt={product.name}
            width={340}
            height={260}
            className="aspect-[170/133] w-full rounded-xl object-cover"
          />
          <p className="mt-3 text-xs font-bold uppercase tracking-wide text-[var(--accent)]">{product.category}</p>
          <h2 className="mt-1 min-h-[3rem] font-extrabold leading-tight">{product.name}</h2>
          <p className="mt-1 text-lg font-black">{money(product.price)}</p>
          <p className={`text-xs font-semibold ${product.stock > 0 ? "text-[var(--success-ink)]" : "text-[var(--danger-ink)]"}`}>
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>
          <AddToCartButton product={product} />
        </article>
      ))}
    </div>
  );
}

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-10">
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">Printive store</p>
      <h1 className="mt-2 text-4xl font-black">Shop all products</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">Every order is cash on delivery, with online courier tracking.</p>
      <div className="mt-8">
        <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading products...</p>}>
          <ProductGrid />
        </Suspense>
      </div>
    </div>
  );
}
