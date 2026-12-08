import type { BookingStatus } from "@prisma/client";
import { cn } from "@/lib/utils";

interface BookingStatusBadgeProps {
  status: BookingStatus;
  className?: string;
}

const statusMeta: Record<
  BookingStatus,
  {
    label: string;
    classes: string;
  }
> = {
  PENDING: {
    label: "Pending",
    classes:
      "bg-[var(--dash-warning-bg,var(--status-pending-bg))] text-[var(--dash-warning-text,var(--status-pending))]",
  },
  ACCEPTED: {
    label: "Accepted",
    classes:
      "bg-[var(--dash-success-bg,var(--status-accepted-bg))] text-[var(--dash-success-text,var(--status-accepted))]",
  },
  REJECTED: {
    label: "Rejected",
    classes: "bg-status-danger-bg text-status-danger",
  },
  CANCELLED: {
    label: "Cancelled",
    classes: "bg-status-danger-bg text-status-danger",
  },
  COMPLETED: {
    label: "Completed",
    classes:
      "bg-[var(--dash-border,var(--status-completed-bg))] text-[var(--dash-ink,var(--status-completed))]",
  },
};

export function BookingStatusBadge({
  status,
  className,
}: BookingStatusBadgeProps) {
  const meta = statusMeta[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold leading-none",
        meta.classes,
        className
      )}
    >
      {meta.label}
    </span>
  );
}
