import type { VerificationStatus } from "@prisma/client";
import Link from "next/link";
import { AlertCircle, Clock, ShieldCheck } from "lucide-react";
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
    return (
      <div className="flex items-start gap-3 rounded-[12px] border-2 border-ink bg-tram p-4 text-white shadow-poster-sm">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2} />
        <div>
          <p className="font-heading text-sm font-extrabold">
            Profile verified
          </p>
          <p className="text-xs font-medium text-white/90">
            Your profile is live in search results and can receive hire
            requests.
          </p>
        </div>
      </div>
    );
  }

  if (status === "REJECTED") {
    return (
      <div className="flex flex-col gap-3 rounded-[12px] border-2 border-ink bg-tomato p-4 text-white shadow-poster-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2} />
          <div>
            <p className="font-heading text-sm font-extrabold">
              Profile needs changes
            </p>
            <p className="text-xs font-medium text-white/95">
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
    <div className="flex items-start gap-3 rounded-[12px] border-2 border-ink bg-taxi p-4 text-ink shadow-poster-sm">
      <Clock className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2} />
      <div>
        <p className="font-heading text-sm font-extrabold">Under review</p>
        <p className="text-xs font-semibold text-ink/85">
          An admin will review your profile shortly. Once approved, it will
          appear in public search.
        </p>
      </div>
    </div>
  );
}
