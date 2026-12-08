"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { transitionBookingAction } from "@/actions/bookings";
import { Button } from "@/components/ui/button";

export function InlineBookingResponse({ bookingId }: { bookingId: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleAction(toStatus: "ACCEPTED" | "REJECTED") {
    setError(null);
    startTransition(async () => {
      const res = await transitionBookingAction({ bookingId, toStatus });
      if (!res.success) {
        setError(res.error);
        return;
      }
      router.refresh();
    });
  }

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="default"
          size="sm"
          disabled={isPending}
          onClick={() => handleAction("ACCEPTED")}
          className="min-h-[38px] rounded-full px-4 font-semibold"
        >
          Accept
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={isPending}
          onClick={() => handleAction("REJECTED")}
          className="min-h-[38px] rounded-full border-0 bg-[var(--dash-surface)] px-4 font-semibold text-[var(--dash-ink)] hover:bg-[var(--dash-surface)]/90"
        >
          Decline
        </Button>
      </div>
      {error && (
        <p className="text-xs font-medium text-status-danger">{error}</p>
      )}
    </div>
  );
}
