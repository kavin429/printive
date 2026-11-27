"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-[var(--panel)] p-6 sm:p-8">
      <h2 className="text-2xl font-black">Send us a message</h2>
      <p className="mt-1 text-sm text-[var(--muted)]">Tell us what you need and we&apos;ll get back to you.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-bold">Your name</label>
          <input id="contact-name" name="name" required className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-bold">Email address</label>
          <input id="contact-email" name="email" type="email" required className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="block text-sm font-bold">Message</label>
          <textarea id="contact-message" name="message" rows={5} required className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
        </div>
      </div>

      <button type="submit" className="mt-5 rounded-xl bg-[var(--brand)] px-7 py-3 font-bold text-white transition hover:bg-[var(--accent)]">
        Send message
      </button>

      {sent && (
        <p role="status" className="mt-4 rounded-xl bg-[var(--surface)] p-4 text-sm font-semibold text-[var(--brand)]">
          Thanks! Your message has been noted. You can also email us at hello@printive.lk.
        </p>
      )}
    </form>
  );
}
