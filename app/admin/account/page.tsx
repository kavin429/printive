import { Suspense } from "react";
import { AdminAccountForm } from "@/components/admin/AdminAccountForm";
import { requireAdmin } from "@/lib/auth";
import { getUserById } from "@/lib/data";

export const instant = false;

async function AccountContent() {
  const session = await requireAdmin();

  let profile = {
    name: session.name,
    email: session.email,
    phone: "",
    address: "",
  };

  try {
    const user = await getUserById(session.id);
    if (user) {
      profile = {
        name: user.name,
        email: user.email,
        phone: user.phone ?? "",
        address: user.address ?? "",
      };
    }
  } catch {
    // Fall back to the session details if the profile read is unavailable.
  }

  return <AdminAccountForm profile={profile} />;
}

export default function AdminAccountPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">Admin account</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">Update admin details or reset the login password.</p>
      </div>
      <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading account...</p>}>
        <AccountContent />
      </Suspense>
    </div>
  );
}
