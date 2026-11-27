import Image from "next/image";
import Link from "next/link";
import { Nunito } from "next/font/google";
import { Suspense } from "react";
import { limeButton } from "@/app/components/site";
import { getCategories } from "@/lib/data";
import type { Category } from "@/lib/types";

const font = Nunito({ subsets: ["latin"] });

export const instant = false;

async function CategoryCards() {
  let categories: Category[];
  try {
    categories = await getCategories();
  } catch {
    return (
      <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">
        Categories are unavailable right now. Start MySQL in XAMPP and import database/printive.sql.
      </p>
    );
  }

  if (categories.length === 0) {
    return (
      <p className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-8 text-sm text-[var(--muted)]">
        No categories yet. The admin can add real categories in Admin → Categories.
      </p>
    );
  }

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category) => (
        <li key={category.id}>
          <Link
            href={`/categories/${category.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[var(--panel)] shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <Image
              src={category.image || "/hero.jpg"}
              alt=""
              width={166}
              height={147}
              className="aspect-[166/147] w-full object-cover"
            />
            <span className="flex flex-1 flex-col p-4">
              <span className="text-lg font-extrabold leading-snug">{category.name}</span>
              <span className="mt-1 flex-1 text-sm">{category.description ?? "Explore our printed products in this category."}</span>
              <span className="mt-3 text-sm font-bold text-[var(--accent)] group-hover:underline">Explore →</span>
            </span>
          </Link>
        </li>
      ))}

      <li className="flex flex-col items-start justify-center rounded-2xl bg-[var(--accent-muted)] p-6">
        <h2 className="text-2xl font-black leading-tight">Need something custom?</h2>
        <p className="mt-2 text-sm font-semibold">Tell us your idea and get a fixed-price quote.</p>
        <Link href="/custom-orders#quote" className={`${limeButton} mt-4 px-5 py-2 text-sm`}>Get a Quote <span>→</span></Link>
      </li>
    </ul>
  );
}

export default function CategoriesPage() {
  return (
    <div className={`${font.className} min-h-screen w-full bg-[var(--surface)] text-[var(--ink)]`}>
      <div>
        <section className="bg-gradient-to-r from-[var(--accent-soft)] to-[var(--border-strong)] px-4 py-10 text-center">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold">
            <Link href="/" className="hover:underline">Home</Link> / <span>Categories</span>
          </nav>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">Shop by Category</h1>
          <span className="mx-auto mt-3 block h-1 w-20 rounded-full bg-[var(--lime)]" />
          <p className="mx-auto mt-4 max-w-md font-semibold">Find beautiful designs and personalized products for every occasion.</p>
        </section>

        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-10">
          <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading categories...</p>}>
            <CategoryCards />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
