import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: React.ReactNode;
  highlight?: boolean;
  actions?: React.ReactNode;
  className?: string;
}

export function StatCard({
  label,
  value,
  highlight = false,
  actions,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between rounded-[var(--dash-radius-card,24px)] border p-4 transition-colors duration-150 sm:p-6",
        highlight
          ? "border-[var(--dash-ink,var(--ink))]/15 bg-[var(--dash-lime,var(--lime))] text-[var(--dash-ink,var(--ink))]"
          : "border-[var(--dash-border,var(--border))] bg-[var(--dash-surface,var(--card))] text-[var(--dash-ink,var(--ink))]",
        className
      )}
    >
      <div>
        <div className="font-display text-[32px] leading-9 font-extrabold tracking-[-0.03em] tabular-nums">
          {value}
        </div>
        <p
          className={cn(
            "mt-1.5 text-sm font-medium",
            highlight
              ? "text-[var(--dash-ink,var(--ink))]"
              : "text-[var(--dash-muted,var(--text-secondary))]"
          )}
        >
          {label}
        </p>
      </div>

      {actions && <div className="mt-4 flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
