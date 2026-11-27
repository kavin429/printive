"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { money } from "@/lib/format";
import type { Template } from "@/lib/types";

export default function TemplateGrid({ templates }: { templates: Template[] }) {
  const [active, setActive] = useState("All");
  const filters = ["All", ...Array.from(new Set(templates.map((template) => template.category_name ?? "Other")))];
  const visible = templates.filter((template) => active === "All" || (template.category_name ?? "Other") === active);

  if (templates.length === 0) {
    return (
      <p className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-8 text-sm text-[var(--muted)]">
        No templates yet. The admin can add real templates with fixed prices in Admin → Templates.
      </p>
    );
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
            className={`rounded-full border-2 px-5 py-1.5 text-sm font-bold transition ${
              active === filter ? "border-[var(--brand)] bg-[var(--brand)] text-white" : "border-[var(--accent-soft)] hover:bg-[var(--panel)]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((template) => (
          <li key={template.id} className="overflow-hidden rounded-2xl bg-[var(--panel)] shadow-sm transition hover:shadow-lg">
            <Image
              src={template.image || "/hero.jpg"}
              alt={template.name}
              width={170}
              height={140}
              className="aspect-[170/140] w-full object-cover"
            />
            <div className="p-4">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[var(--accent)]">
                {template.category_name ?? "Template"}
              </p>
              <h3 className="mt-1 text-lg font-extrabold">{template.name}</h3>
              <p className="mt-2 text-base font-black">Fixed price: {money(template.price)}</p>
              <Link
                href={`/custom-orders?template=${template.id}#quote`}
                className="mt-3 inline-block rounded-xl bg-[var(--lime-bright)] px-5 py-2 text-sm font-bold hover:brightness-95"
              >
                Get fixed-price quote →
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
