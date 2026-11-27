import Image from "next/image";
import { Nunito } from "next/font/google";
import { Suspense } from "react";
import { SectionHeading } from "@/app/components/site";
import { getTemplates } from "@/lib/data";
import type { Template } from "@/lib/types";
import TemplateGrid from "./TemplateGrid";

const font = Nunito({ subsets: ["latin"] });

export const instant = false;

async function TemplateList() {
  let templates: Template[];
  try {
    templates = await getTemplates();
  } catch {
    return (
      <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">
        Templates are unavailable right now. Start MySQL in XAMPP and import database/printive.sql.
      </p>
    );
  }

  return <TemplateGrid templates={templates} />;
}

export default function TemplatesPage() {
  return (
    <div className={`${font.className} min-h-screen w-full bg-[var(--surface)] text-[var(--ink)]`}>
      <div>
        <section className="bg-gradient-to-r from-[var(--accent-soft)] to-[var(--border-strong)]">
          <div className="mx-auto grid max-w-[1200px] items-center gap-6 px-4 py-10 sm:px-10 md:grid-cols-2">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand)]">Digital Products</p>
              <h1 className="mt-3 text-4xl font-black leading-tight sm:text-5xl">Design Templates<br />&amp; Printables</h1>
              <p className="mt-4 max-w-sm font-semibold">Editable, ready-to-use templates with fixed prices. Request a quote in one click.</p>
              <a href="#templates" className="inline-flex items-center gap-3 rounded-xl bg-[var(--lime-bright)] px-7 py-3 font-bold text-[var(--ink)] shadow-md transition hover:brightness-95">Browse Templates <span>→</span></a>
            </div>
            <Image src="/promo-templates.jpg" alt="Laptop showing a selection of design templates" width={258} height={192} priority className="h-auto w-full max-w-md justify-self-center rounded-3xl shadow-lg" />
          </div>
        </section>

        <div id="templates" className="mx-auto max-w-[1200px] scroll-mt-6 px-4 py-10 sm:px-10">
          <SectionHeading title="Browse Templates" link="Request a custom design" href="/custom-orders#quote" />
          <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading templates...</p>}>
            <TemplateList />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
