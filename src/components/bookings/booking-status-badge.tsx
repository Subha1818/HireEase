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
    variant: "warning" | "lime" | "danger" | "ink";
  }
> = {
  PENDING: { label: "Pending", variant: "warning" },
  ACCEPTED: { label: "Accepted", variant: "lime" },
  REJECTED: { label: "Rejected", variant: "danger" },
  CANCELLED: { label: "Cancelled", variant: "danger" },
  COMPLETED: { label: "Completed", variant: "ink" },
};

export function BookingStatusBadge({
  status,
  className,
}: BookingStatusBadgeProps) {
  const meta = statusMeta[status];
  return (
    <Badge variant={meta.variant} className={className}>
      {meta.label}
    </Badge>
  );
}
