export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Pending: "bg-[var(--warning-bg)] text-[var(--warning-ink)]",
    Packed: "bg-[var(--packed-bg)] text-[var(--brand)]",
    Shipped: "bg-[var(--info-bg)] text-[var(--info-ink)]",
    "Out for delivery": "bg-[var(--success-bg)] text-[var(--success-ink)]",
    Delivered: "bg-[var(--lime-bright)] text-[var(--ink)]",
    Cancelled: "bg-[var(--danger-bg)] text-[var(--danger-ink)]",
  };
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${styles[status] ?? "bg-[var(--panel)] text-[var(--muted)]"}`}>
      {status}
    </span>
  );
}
