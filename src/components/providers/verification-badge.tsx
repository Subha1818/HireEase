import type { VerificationStatus } from "@prisma/client";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface VerificationBadgeProps {
  status: VerificationStatus;
  className?: string;
}

export function VerificationBadge({
  status,
  className,
}: VerificationBadgeProps) {
  switch (status) {
    case "VERIFIED":
      return (
        <span
          className={cn(
            "inline-flex items-center gap-1 text-xs font-medium text-ink",
            className
          )}
        >
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-lime text-ink">
            <Check className="h-2.5 w-2.5" strokeWidth={3} />
          </span>
          <span>Verified</span>
        </span>
      );
    case "REJECTED":
      return (
        <Badge variant="danger" className={className}>
          <span
            className="h-1.5 w-1.5 rounded-full bg-status-danger"
            aria-hidden="true"
          />
          <span>Needs review</span>
        </Badge>
      );
    default:
      return (
        <Badge variant="pending" className={className}>
          <span
            className="h-1.5 w-1.5 rounded-full bg-status-pending"
            aria-hidden="true"
          />
          <span>Verification pending</span>
        </Badge>
      );
  }
}
