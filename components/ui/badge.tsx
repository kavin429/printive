import * as React from "react";

import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "success" | "danger" | "warning" | "muted" | "outline";

const variants: Record<BadgeVariant, string> = {
  default: "bg-[var(--accent-muted)] text-[var(--ink)]",
  success: "bg-[var(--success-bg)] text-[var(--success-ink)]",
  danger: "bg-[var(--danger-bg)] text-[var(--danger-ink)]",
  warning: "bg-[var(--warning-bg)] text-[var(--warning-ink)]",
  muted: "bg-[var(--control-bg)] text-[var(--muted)]",
  outline: "border border-[var(--border-strong)] text-[var(--ink)]",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
