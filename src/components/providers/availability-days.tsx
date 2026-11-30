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
              "rounded-full border border-border text-xs font-bold",
              compact ? "px-2 py-0.5" : "px-2.5 py-1",
              isActive
                ? "bg-lime text-ink"
                : "bg-surface text-muted-foreground opacity-50"
            )}
          >
            {day.label}
          </span>
        );
      })}
    </div>
  );
}
