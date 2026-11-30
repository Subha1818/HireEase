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
        <Badge variant="tram" className={className}>
          <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
          Verified
        </Badge>
      );
    case "REJECTED":
      return (
        <Badge variant="tomato" className={className}>
          <ShieldAlert className="h-3.5 w-3.5" strokeWidth={2} />
          Needs review
        </Badge>
      );
    default:
      return (
        <Badge variant="taxi" className={className}>
          <Clock className="h-3.5 w-3.5" strokeWidth={2} />
          Verification pending
        </Badge>
      );
  }
}
