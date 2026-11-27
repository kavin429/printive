import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AddToCartButton } from "@/components/AddToCartButton";
import { getCategoryBySlug, getProductsByCategoryId } from "@/lib/data";
import { money } from "@/lib/format";

export const instant = false;

async function CategoryProducts({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let category;
  try {
    category = await getCategoryBySlug(slug);
  } catch {
    return <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">Could not load this category.</p>;
  }
  if (!category) notFound();

  let products;
  try {
    products = await getProductsByCategoryId(category.id);
  } catch {
    return <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">Could not load products.</p>;
  }

  return (
    <>
      <section className="bg-gradient-to-r from-[var(--accent-soft)] to-[var(--border-strong)] px-4 py-10 text-center">
        <nav aria-label="Breadcrumb" className="text-sm font-semibold">
          <Link href="/categories" className="hover:underline">Categories</Link> / <span>{category.name}</span>
        </nav>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">{category.name}</h1>
        {category.description && <p className="mx-auto mt-3 max-w-xl font-semibold">{category.description}</p>}
      </section>

      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-10">
        {products.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-8 text-sm text-[var(--muted)]">
            No products in this category yet. Ask for a fixed-price quote instead.{" "}
            <Link href="/custom-orders#quote" className="font-bold text-[var(--accent)] hover:underline">Request a quote →</Link>
          </div>
        ) : (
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
                <h2 className="mt-3 min-h-[3rem] font-extrabold leading-tight">{product.name}</h2>
                <p className="mt-1 text-lg font-black">{money(product.price)}</p>
                <p className={`text-xs font-semibold ${product.stock > 0 ? "text-[var(--success-ink)]" : "text-[var(--danger-ink)]"}`}>
                  {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                </p>
                <AddToCartButton product={product} />
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--ink)]">
      <Suspense fallback={<p className="p-10 text-sm text-[var(--muted)]">Loading category...</p>}>
        <CategoryProducts params={params} />
      </Suspense>
    </div>
  );
}
