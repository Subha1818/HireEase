import { DAY_OPTIONS } from "@/lib/validations/provider-profile";
import { cn } from "@/lib/utils";

interface AvailabilityDaysProps {
  availableDays: string[];
  compact?: boolean;
  className?: string;
}

export function AvailabilityDays({
  availableDays,
  compact = false,
  className,
}: AvailabilityDaysProps) {
  const activeSet = new Set(availableDays);

  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {DAY_OPTIONS.map((day) => {
        const isActive = activeSet.has(day.value);
        return (
          <span
            key={day.value}
            className={cn(
              "rounded-full border text-xs font-medium",
              compact ? "px-2.5 py-0.5" : "px-3 py-1",
              isActive
                ? "border-[var(--dash-ink,var(--ink))] bg-[var(--dash-ink,var(--ink))] font-semibold text-white"
                : "border-[var(--dash-border,var(--border))] bg-[var(--dash-bg,var(--canvas))] text-[var(--dash-muted,var(--text-secondary))] opacity-55"
            )}
          >
            {day.label}
          </span>
        );
      })}
    </div>
  );
}
