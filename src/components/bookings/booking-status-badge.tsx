import type { BookingStatus } from "@prisma/client";
import { Badge } from "@/components/ui/badge";

interface BookingStatusBadgeProps {
  status: BookingStatus;
  className?: string;
}

const statusMeta: Record<
  BookingStatus,
  {
    label: string;
    dotClass: string;
    variant: "pending" | "accepted" | "completed" | "danger";
  }
> = {
  PENDING: {
    label: "Pending",
    dotClass: "bg-status-pending",
    variant: "pending",
  },
  ACCEPTED: {
    label: "Accepted",
    dotClass: "bg-status-accepted",
    variant: "accepted",
  },
  REJECTED: {
    label: "Rejected",
    dotClass: "bg-status-danger",
    variant: "danger",
  },
  CANCELLED: {
    label: "Cancelled",
    dotClass: "bg-status-danger",
    variant: "danger",
  },
  COMPLETED: {
    label: "Completed",
    dotClass: "bg-status-completed",
    variant: "completed",
  },
};

export function BookingStatusBadge({
  status,
  className,
}: BookingStatusBadgeProps) {
  const meta = statusMeta[status];
  return (
    <Badge variant={meta.variant} className={className}>
      <span
        className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`}
        aria-hidden="true"
      />
      <span>{meta.label}</span>
    </Badge>
  );
}
