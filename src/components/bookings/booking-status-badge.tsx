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
    variant: "taxi" | "tram" | "tomato" | "neutral" | "sky";
  }
> = {
  PENDING: { label: "Pending", variant: "taxi" },
  ACCEPTED: { label: "Accepted", variant: "tram" },
  REJECTED: { label: "Rejected", variant: "tomato" },
  CANCELLED: { label: "Cancelled", variant: "neutral" },
  COMPLETED: { label: "Completed", variant: "sky" },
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
