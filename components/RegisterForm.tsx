"use client";

import Link from "next/link";
import { useActionState } from "react";
import { registerAction } from "@/app/actions/auth";

export function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, undefined);

  return (
    <form action={action} className="mt-6 space-y-4">
      {state?.error && (
        <p role="alert" className="rounded-lg bg-[var(--danger-bg)] px-4 py-3 text-sm font-semibold text-[var(--danger-ink)]">
          {state.error}
        </p>
      )}
      <div>
        <label htmlFor="name" className="block text-sm font-bold">Full name</label>
        <input id="name" name="name" required className="mt-1 w-full rounded-xl border border-[var(--border-strong)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-bold">Email address</label>
        <input id="email" name="email" type="email" required className="mt-1 w-full rounded-xl border border-[var(--border-strong)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-bold">Phone number</label>
        <input id="phone" name="phone" className="mt-1 w-full rounded-xl border border-[var(--border-strong)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
      </div>
      <div>
        <label htmlFor="address" className="block text-sm font-bold">Delivery address</label>
        <textarea id="address" name="address" rows={2} className="mt-1 w-full rounded-xl border border-[var(--border-strong)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-bold">Password</label>
        <input id="password" name="password" type="password" minLength={6} required className="mt-1 w-full rounded-xl border border-[var(--border-strong)] px-4 py-3 outline-none focus:border-[var(--accent)]" />
      </div>
      <button type="submit" disabled={pending} className="w-full rounded-xl bg-[var(--brand)] px-6 py-3 font-bold text-white transition hover:bg-[var(--accent)] disabled:opacity-60">
        {pending ? "Creating account..." : "Create account"}
      </button>
      <p className="text-center text-sm">
        Already registered? <Link href="/login" className="font-bold text-[var(--accent)] hover:underline">Sign in</Link>
      </p>
    </form>
  );
}
