"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { money } from "@/lib/format";
import type { Product, Template } from "@/lib/types";

type QuoteFormProps = {
  products: Product[];
  templates: Template[];
  selectedProductId?: number | null;
  selectedTemplateId?: number | null;
  quoteEmail: string;
};

type Source = "product" | "template";

const field = "mt-1 w-full rounded-xl border border-[var(--accent-soft)] bg-[var(--surface)] px-4 py-2.5 font-normal outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--accent-soft)]";

export default function QuoteForm({
  products,
  templates,
  selectedProductId,
  selectedTemplateId,
  quoteEmail,
}: QuoteFormProps) {
  const initialSource: Source = selectedTemplateId && templates.some((template) => template.id === selectedTemplateId)
    ? "template"
    : "product";
  const [source, setSource] = useState<Source>(initialSource);
  const [productId, setProductId] = useState<number>(
    selectedProductId && products.some((product) => product.id === selectedProductId)
      ? selectedProductId
      : products[0]?.id ?? 0,
  );
  const [templateId, setTemplateId] = useState<number>(
    selectedTemplateId && templates.some((template) => template.id === selectedTemplateId)
      ? selectedTemplateId
      : templates[0]?.id ?? 0,
  );
  const [qty, setQty] = useState(1);

  const options =
    source === "product"
      ? products.map((product) => ({
          id: product.id,
          name: product.name,
          price: product.price,
          category: product.category,
        }))
      : templates.map((template) => ({
          id: template.id,
          name: template.name,
          price: template.price,
          category: template.category_name ?? "Template",
        }));

  const activeId = source === "product" ? productId : templateId;
  const selected = options.find((option) => option.id === activeId) ?? options[0];
  const unitPrice = selected ? Number(selected.price) : 0;
  const fixedTotal = unitPrice * (Number.isInteger(qty) && qty > 0 ? qty : 1);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;

    const data = new FormData(event.currentTarget);
    const body = [
      `Name: ${String(data.get("Name") ?? "")}`,
      `Phone: ${String(data.get("Phone") ?? "")}`,
      `Email: ${String(data.get("Email") ?? "")}`,
      `Quote type: ${source === "product" ? "Product" : "Template"}`,
      `Item: ${selected.name}`,
      `Category: ${selected.category}`,
      `Quantity: ${qty}`,
      `Fixed unit price: ${money(unitPrice)}`,
      `Fixed total: ${money(fixedTotal)}`,
      `Needed by: ${String(data.get("Needed by") ?? "Not specified")}`,
      "",
      "Details:",
      String(data.get("Details") ?? ""),
      "",
      "This quote uses the fixed price shown on the Printive website.",
    ].join("\n");

    window.location.href = `mailto:${quoteEmail}?subject=${encodeURIComponent(
      `Fixed-price quote: ${selected.name} x ${qty}`,
    )}&body=${encodeURIComponent(body)}`;
  }

  const hasPrices = products.length > 0 || templates.length > 0;

  if (!hasPrices) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-6 text-sm text-[var(--muted)]">
        No fixed prices are available yet. The admin can add products in{" "}
        <Link href="/admin/products" className="font-bold text-[var(--accent)] hover:underline">Admin → Products</Link>{" "}
        and templates in{" "}
        <Link href="/admin/templates" className="font-bold text-[var(--accent)] hover:underline">Admin → Templates</Link>.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl bg-[var(--panel)] p-6 text-sm font-bold sm:grid-cols-2 sm:p-8">
      <div className="sm:col-span-2 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={source === "product"}
          onClick={() => setSource("product")}
          disabled={products.length === 0}
          className={`rounded-full border-2 px-5 py-1.5 text-sm font-bold transition disabled:opacity-40 ${
            source === "product" ? "border-[var(--brand)] bg-[var(--brand)] text-white" : "border-[var(--accent-soft)] hover:bg-[var(--surface)]"
          }`}
        >
          Products ({products.length})
        </button>
        <button
          type="button"
          aria-pressed={source === "template"}
          onClick={() => setSource("template")}
          disabled={templates.length === 0}
          className={`rounded-full border-2 px-5 py-1.5 text-sm font-bold transition disabled:opacity-40 ${
            source === "template" ? "border-[var(--brand)] bg-[var(--brand)] text-white" : "border-[var(--accent-soft)] hover:bg-[var(--surface)]"
          }`}
        >
          Templates ({templates.length})
        </button>
      </div>

      <label>Your name *<input name="Name" required autoComplete="name" className={field} /></label>
      <label>Phone number *<input name="Phone" type="tel" required autoComplete="tel" className={field} /></label>
      <label>Email *<input name="Email" type="email" required autoComplete="email" className={field} /></label>
      <label>
        {source === "product" ? "Product" : "Template"} *
        <select
          name="Item"
          required
          value={activeId}
          onChange={(event) => {
            const id = Number(event.target.value);
            if (source === "product") setProductId(id);
            else setTemplateId(id);
          }}
          className={field}
        >
          {options.map((option) => <option key={option.id} value={option.id}>{option.name} — {money(option.price)}</option>)}
        </select>
      </label>
      <label>Quantity *<input name="Quantity" type="number" min={1} value={qty} onChange={(event) => setQty(Number(event.target.value))} required className={field} /></label>
      <label>Needed by<input name="Needed by" type="date" className={field} /></label>

      <div className="sm:col-span-2 rounded-2xl bg-[var(--lime-soft)] p-5">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[var(--accent)]">Fixed price summary</p>
        <div className="mt-2 grid gap-1 text-sm font-normal sm:grid-cols-3">
          <p><span className="font-bold">Item:</span> {selected?.name ?? "—"}</p>
          <p><span className="font-bold">Unit price:</span> {money(unitPrice)}</p>
          <p><span className="font-bold">Quantity:</span> {qty}</p>
        </div>
        <p className="mt-3 text-xl font-black">Fixed total: {money(fixedTotal)}</p>
        <p className="mt-1 text-xs font-normal">This is the price set by Printive. Your email request will include it.</p>
      </div>

      <label className="sm:col-span-2">
        Describe your idea *
        <textarea name="Details" required rows={5} placeholder="Size, colours, names, text and anything else we should know" className={field} />
      </label>
      <p className="font-normal sm:col-span-2">
        This opens your email app with your details and the fixed total filled in. Attach any photos or design files there, then press send.
      </p>
      <button type="submit" className="rounded-xl bg-[var(--lime-bright)] px-7 py-3 text-base font-bold shadow-md transition hover:brightness-95 sm:col-span-2 sm:justify-self-start">
        Create Fixed-Price Email Request →
      </button>
    </form>
  );
}
