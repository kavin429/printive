"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction } from "@/app/actions/auth";

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, undefined);

  return (
    <form action={action} className="mt-6 space-y-4">
      {state?.error && (
        <p role="alert" className="rounded-lg bg-[var(--danger-bg)] px-4 py-3 text-sm font-semibold text-[var(--danger-ink)]">
          {state.error}
        </p>
      )}
      <div>
        <label htmlFor="email" className="block text-sm font-bold">Email address</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          className="mt-1 w-full rounded-xl border border-[var(--border-strong)] px-4 py-3 outline-none focus:border-[var(--accent)]"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-bold">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="Your password"
          className="mt-1 w-full rounded-xl border border-[var(--border-strong)] px-4 py-3 outline-none focus:border-[var(--accent)]"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-[var(--brand)] px-6 py-3 font-bold text-white transition hover:bg-[var(--accent)] disabled:opacity-60"
      >
        {pending ? "Signing in..." : "Sign in"}
      </button>
      <p className="text-center text-sm">
        New customer? <Link href="/register" className="font-bold text-[var(--accent)] hover:underline">Create an account</Link>
      </p>
    </form>
  );
}
