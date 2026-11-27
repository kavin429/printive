"use client";

import { useActionState } from "react";
import { updateAdminAccountAction } from "@/app/actions/admin";

type AdminProfile = {
  name: string;
  email: string;
  phone: string;
  address: string;
};

const inputClass = "mt-1 w-full rounded-xl border border-[var(--border-strong)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]";

export function AdminAccountForm({ profile }: { profile: AdminProfile }) {
  const [state, action, pending] = useActionState(updateAdminAccountAction, undefined);

  return (
    <form action={action} className="space-y-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
      {state?.error && (
        <p role="alert" className="rounded-lg bg-[var(--danger-bg)] px-4 py-3 text-sm font-semibold text-[var(--danger-ink)]">
          {state.error}
        </p>
      )}
      {state?.ok && state.message && (
        <p role="status" className="rounded-lg bg-[var(--success-bg)] px-4 py-3 text-sm font-semibold text-[var(--success-ink)]">
          {state.message}
        </p>
      )}

      <section>
        <h2 className="text-xl font-extrabold">Admin details</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="admin-name" className="text-sm font-bold">Name</label>
            <input id="admin-name" name="name" required defaultValue={profile.name} className={inputClass} />
          </div>
          <div>
            <label htmlFor="admin-email" className="text-sm font-bold">Email</label>
            <input id="admin-email" value={profile.email} readOnly className={`${inputClass} opacity-70`} />
            <p className="mt-1 text-xs text-[var(--muted)]">Email cannot be changed here.</p>
          </div>
          <div>
            <label htmlFor="admin-phone" className="text-sm font-bold">Phone</label>
            <input id="admin-phone" name="phone" defaultValue={profile.phone} className={inputClass} />
          </div>
          <div>
            <label htmlFor="admin-address" className="text-sm font-bold">Address</label>
            <input id="admin-address" name="address" defaultValue={profile.address} className={inputClass} />
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--divider)] pt-6">
        <h2 className="text-xl font-extrabold">Reset password</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Leave these blank to keep your current password. The bootstrap password from the environment is only used before the first admin exists.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="current-password" className="text-sm font-bold">Current password</label>
            <input id="current-password" name="currentPassword" type="password" autoComplete="current-password" className={inputClass} />
          </div>
          <div>
            <label htmlFor="new-password" className="text-sm font-bold">New password</label>
            <input id="new-password" name="newPassword" type="password" autoComplete="new-password" minLength={8} className={inputClass} />
          </div>
          <div>
            <label htmlFor="confirm-password" className="text-sm font-bold">Confirm new password</label>
            <input id="confirm-password" name="confirmPassword" type="password" autoComplete="new-password" minLength={8} className={inputClass} />
          </div>
        </div>
      </section>

      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-[var(--brand)] px-6 py-3 font-bold text-white transition hover:bg-[var(--accent)] disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save admin account"}
      </button>
    </form>
  );
}
