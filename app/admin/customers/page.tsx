import { Suspense } from "react";
import { getCustomers } from "@/lib/data";
import { dateLabel, money } from "@/lib/format";

export const instant = false;

async function CustomersTable() {
  let customers: Awaited<ReturnType<typeof getCustomers>>;
  try {
    customers = await getCustomers();
  } catch {
    return <p className="rounded-xl bg-[var(--danger-bg)] p-6 text-sm font-semibold text-[var(--danger-ink)]">Could not load customers.</p>;
  }

  if (customers.length === 0) return <p className="text-sm text-[var(--muted)]">No customer accounts yet.</p>;

  return (
    <div className="overflow-x-auto rounded-2xl bg-[var(--surface)] shadow-sm">
      <table className="w-full min-w-[700px] text-left text-sm">
        <thead className="bg-[var(--panel)] text-xs uppercase text-[var(--accent)]">
          <tr>
            <th className="px-4 py-3">Customer</th>
            <th className="px-4 py-3">Contact</th>
            <th className="px-4 py-3">Address</th>
            <th className="px-4 py-3">Orders</th>
            <th className="px-4 py-3">Total spent</th>
            <th className="px-4 py-3">Joined</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--divider)]">
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td className="px-4 py-3 font-bold">{customer.name}</td>
              <td className="px-4 py-3">
                <p>{customer.email}</p>
                <p className="text-xs text-[var(--muted)]">{customer.phone || "—"}</p>
              </td>
              <td className="max-w-56 px-4 py-3 text-xs">{customer.address || "—"}</td>
              <td className="px-4 py-3">{Number(customer.order_count)}</td>
              <td className="px-4 py-3 font-bold">{money(customer.total_spent)}</td>
              <td className="px-4 py-3 text-xs">{customer.created_at ? dateLabel(customer.created_at) : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black">Customers</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">Everyone with a customer account, and their order totals.</p>
      </div>
      <Suspense fallback={<p className="text-sm text-[var(--muted)]">Loading customers...</p>}>
        <CustomersTable />
      </Suspense>
    </div>
  );
}
