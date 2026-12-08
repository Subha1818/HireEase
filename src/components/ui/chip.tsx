import * as React from "react";
import { cn } from "@/lib/utils";

interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "lime" | "dark" | "muted";
}

export function Chip({
  variant = "default",
  className,
  children,
  ...props
}: ChipProps) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink,var(--ink))] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--dash-lime,var(--lime))] cursor-pointer",
        variant === "lime" &&
          "bg-[var(--dash-lime,var(--lime))] font-semibold text-[var(--dash-ink,var(--ink))] hover:bg-[var(--dash-lime-hover,var(--lime-hover))]",
        variant === "dark" &&
          "bg-[var(--dash-ink,var(--ink))] font-semibold text-white hover:opacity-90",
        variant === "muted" &&
          "bg-[var(--dash-bg,var(--canvas))] text-[var(--dash-muted,var(--text-secondary))] hover:text-[var(--dash-ink,var(--ink))]",
        variant === "default" &&
          "border border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] text-[var(--dash-ink,var(--ink))] hover:border-[var(--dash-border-strong,var(--border-strong))]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
