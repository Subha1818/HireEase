import type { VerificationStatus } from "@prisma/client";
import Link from "next/link";
import { AlertCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VerificationStatusBannerProps {
  status: VerificationStatus;
  rejectionReason?: string | null;
  showEditButton?: boolean;
}

export function VerificationStatusBanner({
  status,
  rejectionReason,
  showEditButton = false,
}: VerificationStatusBannerProps) {
  if (status === "VERIFIED") {
    return null;
  }

  if (status === "REJECTED") {
    return (
      <div className="flex flex-col gap-3 rounded-[14px] border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-status-danger"
            strokeWidth={2}
          />
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-ink">
              Profile needs changes
            </p>
            <p className="text-xs text-text-secondary">
              {rejectionReason
                ? `Admin note: ${rejectionReason}`
                : "Please update your profile details and resubmit for review."}
            </p>
          </div>
        </div>

        {showEditButton && (
          <Link href="/dashboard/profile" className="shrink-0">
            <Button variant="secondary" size="sm">
              Edit profile
            </Button>
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 rounded-[14px] border border-border bg-card p-4">
      <Clock
        className="mt-0.5 h-4 w-4 shrink-0 text-status-pending"
        strokeWidth={2}
      />
      <div className="space-y-0.5">
        <p className="text-sm font-semibold text-ink">Verification pending</p>
        <p className="text-xs text-text-secondary">
          An admin will review your profile shortly. Once approved, it will
          appear in public search.
        </p>
      </div>
    </div>
  );
}
