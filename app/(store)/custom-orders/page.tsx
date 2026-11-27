import Image from "next/image";
import { Nunito } from "next/font/google";
import { Suspense } from "react";
import { SectionHeading } from "@/app/components/site";
import { CONTACT } from "@/components/contact-details";
import { getProducts, getTemplates } from "@/lib/data";
import type { Product, Template } from "@/lib/types";
import QuoteForm from "./QuoteForm";

const font = Nunito({ subsets: ["latin"] });

export const instant = false;

const steps = [
  ["Choose a priced item", "Pick a real product or template with its fixed price."],
  ["Send the quote request", "Your email shows the fixed unit price and total."],
  ["Confirm the design", "We review the details and finalise your artwork."],
  ["Print & deliver", "We print your order and arrange delivery, cash on delivery."],
];

const audiences = [
  ["Schools", "Planners, calendars, stickers and activity books for students and staff."],
  ["Events", "Cards, keepsakes and personalized gifts for your special day."],
  ["Businesses", "Branded gifts and printed items for your team and customers."],
];

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

async function QuoteSection({
  searchParams,
}: {
  searchParams: Promise<{ template?: string | string[]; product?: string | string[] }>;
}) {
  const params = await searchParams;
  const selectedTemplateId = Number(firstValue(params.template) ?? 0) || null;
  const selectedProductId = Number(firstValue(params.product) ?? 0) || null;

  let products: Product[];
  let templates: Template[];
  try {
    [products, templates] = await Promise.all([getProducts(), getTemplates()]);
  } catch {
    return (
      <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">
        Quote prices are unavailable right now. Start MySQL in XAMPP and import database/printive.sql.
      </p>
    );
  }

  return (
    <QuoteForm
      products={products}
      templates={templates}
      selectedProductId={selectedProductId}
      selectedTemplateId={selectedTemplateId}
      quoteEmail={process.env.QUOTE_EMAIL ?? CONTACT.email}
    />
  );
}

export default function CustomOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string | string[]; product?: string | string[] }>;
}) {
  return (
    <div className={`${font.className} min-h-screen w-full bg-[var(--surface)] text-[var(--ink)]`}>
      <div>
        <section className="bg-gradient-to-r from-[var(--accent-soft)] to-[var(--border-strong)]">
          <div className="mx-auto grid max-w-[1200px] items-center gap-6 px-4 py-10 sm:px-10 md:grid-cols-2">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand)]">Custom Printing</p>
              <h1 className="mt-3 text-4xl font-black leading-tight sm:text-5xl">Made Just<br />for You</h1>
              <p className="mt-4 max-w-sm font-semibold">Add names, photos and your own ideas to unique printed products at a fixed price.</p>
              <a href="#quote" className="inline-flex items-center gap-3 rounded-xl bg-[var(--lime-bright)] px-7 py-3 font-bold text-[var(--ink)] shadow-md transition hover:brightness-95">Request a Fixed-Price Quote <span>→</span></a>
            </div>
            <Image src="/promo-gifts.jpg" alt="Personalized fox mug and letter keyring" width={318} height={219} priority className="h-auto w-full max-w-md justify-self-center rounded-3xl shadow-lg" />
          </div>
        </section>

        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-10">
          <SectionHeading title="How It Works" link="Start your order" href="#quote" />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title} className="rounded-2xl bg-[var(--panel)] p-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--lime-bright)] font-black">{i + 1}</span>
                <h3 className="mt-3 font-extrabold">{title}</h3>
                <p className="mt-1 text-sm">{text}</p>
              </li>
            ))}
          </ol>

          <section className="mt-10 rounded-3xl bg-[var(--accent-muted)] p-6 sm:p-8">
            <h2 className="text-2xl font-black sm:text-3xl">Bulk Orders</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {audiences.map(([title, text]) => (
                <div key={title} className="rounded-2xl bg-white/70 p-5">
                  <h3 className="font-extrabold">{title}</h3>
                  <p className="mt-1 text-sm">{text}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="quote" className="mx-auto mt-10 max-w-3xl scroll-mt-6">
            <h2 className="mb-5 text-center text-2xl font-extrabold sm:text-3xl">
              Request a Fixed-Price Quote
              <span className="mx-auto mt-2 block h-1 w-16 rounded-full bg-[var(--lime)]" />
            </h2>
            <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading fixed prices...</p>}>
              <QuoteSection searchParams={searchParams} />
            </Suspense>
          </section>
        </div>
      </div>
    </div>
  );
}
