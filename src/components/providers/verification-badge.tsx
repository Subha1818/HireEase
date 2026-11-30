import type { VerificationStatus } from "@prisma/client";
import { Clock, ShieldAlert, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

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
        <Badge variant="lime" className={className}>
          <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
          Verified
        </Badge>
      );
    case "REJECTED":
      return (
        <Badge variant="danger" className={className}>
          <ShieldAlert className="h-3.5 w-3.5" strokeWidth={1.75} />
          Needs review
        </Badge>
      );
    default:
      return (
        <Badge variant="warning" className={className}>
          <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
          Verification pending
        </Badge>
      );
  }
}
