import * as React from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "default" | "secondary" | "outline" | "ghost" | "danger" | "success";
type ButtonSize = "default" | "sm" | "icon";

const variants: Record<ButtonVariant, string> = {
  default: "bg-[var(--brand)] text-white hover:bg-[var(--accent)]",
  secondary: "bg-[var(--control-bg)] text-[var(--ink)] hover:bg-[var(--border-strong)]",
  outline: "border border-[var(--border-strong)] bg-transparent text-[var(--ink)] hover:bg-[var(--hover-bg)]",
  ghost: "text-[var(--ink)] hover:bg-[var(--hover-bg)]",
  danger: "bg-[var(--danger-bg)] text-[var(--danger-ink)] hover:brightness-95",
  success: "bg-[var(--lime-bright)] text-[var(--ink)] hover:brightness-95",
};

const sizes: Record<ButtonSize, string> = {
  default: "h-10 px-4 py-2 text-sm",
  sm: "h-8 rounded-lg px-3 text-xs",
  icon: "h-9 w-9",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-bold transition disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { Button };
