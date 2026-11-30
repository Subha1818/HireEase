"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { BookingStatus } from "@prisma/client";
import { transitionBookingAction } from "@/actions/bookings";
import { ConfirmDialog } from "@/components/bookings/confirm-dialog";
import { Button } from "@/components/ui/button";

type TargetAction = "ACCEPTED" | "REJECTED" | "CANCELLED" | "COMPLETED";

interface ActionConfig {
  toStatus: TargetAction;
  label: string;
  variant: "default" | "tomato" | "tram" | "secondary";
  title: string;
  description: string;
  showNoteInput: boolean;
  notePlaceholder?: string;
}

interface BookingActionsProps {
  bookingId: string;
  status: BookingStatus;
  viewerRole: "HIRER" | "PROVIDER";
  startDateIso: string;
  compact?: boolean;
}

export function BookingActions({
  bookingId,
  status,
  viewerRole,
  startDateIso,
  compact = false,
}: BookingActionsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [activeAction, setActiveAction] = useState<ActionConfig | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const canComplete = new Date() >= new Date(startDateIso);

  const actions: ActionConfig[] = [];

  if (status === "PENDING" && viewerRole === "PROVIDER") {
    actions.push({
      toStatus: "ACCEPTED",
      label: "Accept",
      variant: "tram",
      title: "Accept this hire request",
      description:
        "Accepting will share your phone number with the hirer and unlock their full address and contact details.",
      showNoteInput: true,
      notePlaceholder: "Optional welcome note or arrival instructions...",
    });
    actions.push({
      toStatus: "REJECTED",
      label: "Reject",
      variant: "tomato",
      title: "Reject this hire request",
      description:
        "Let the hirer know you are unable to take this schedule.",
      showNoteInput: true,
      notePlaceholder: "Reason for rejecting (optional)...",
    });
  }

  if (status === "PENDING" && viewerRole === "HIRER") {
    actions.push({
      toStatus: "CANCELLED",
      label: "Cancel request",
      variant: "secondary",
      title: "Cancel this hire request",
      description: "Withdraw your pending request before the provider responds.",
      showNoteInput: true,
      notePlaceholder: "Reason for cancelling (optional)...",
    });
  }

  if (status === "ACCEPTED") {
    if (canComplete) {
      actions.push({
        toStatus: "COMPLETED",
        label: "Mark completed",
        variant: "default",
        title: "Mark booking as completed",
        description:
          "Confirm that this booking has been completed.",
        showNoteInput: false,
      });
    }
    actions.push({
      toStatus: "CANCELLED",
      label: "Cancel booking",
      variant: "secondary",
      title: "Cancel accepted booking",
      description:
        "Cancel this accepted booking. Both parties will see the cancellation in the timeline.",
      showNoteInput: true,
      notePlaceholder: "Reason for cancelling (optional)...",
    });
  }

  if (actions.length === 0) return null;

  function handleConfirm(note?: string) {
    if (!activeAction) return;
    const actionToRun = activeAction;

    startTransition(async () => {
      const result = await transitionBookingAction({
        bookingId,
        toStatus: actionToRun.toStatus,
        note,
      });

      setActiveAction(null);

      if (!result.success) {
        setToast({ type: "error", message: result.error });
        return;
      }

      setToast({
        type: "success",
        message: `Booking marked as ${actionToRun.toStatus.toLowerCase()}.`,
      });
      router.refresh();
    });
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {actions.map((act) => (
          <Button
            key={act.toStatus}
            type="button"
            variant={act.variant}
            size={compact ? "sm" : "default"}
            disabled={isPending}
            onClick={() => {
              setToast(null);
              setActiveAction(act);
            }}
          >
            {act.label}
          </Button>
        ))}
      </div>

      {toast && (
        <div
          role="status"
          className={`rounded-[10px] border-2 border-ink px-3.5 py-2 text-xs font-bold shadow-poster-sm ${
            toast.type === "error"
              ? "bg-tomato text-white"
              : "bg-tram text-white"
          }`}
        >
          {toast.message}
        </div>
      )}

      {activeAction && (
        <ConfirmDialog
          open={Boolean(activeAction)}
          onOpenChange={(open) => {
            if (!open) setActiveAction(null);
          }}
          title={activeAction.title}
          description={activeAction.description}
          confirmLabel={activeAction.label}
          confirmVariant={activeAction.variant}
          showNoteInput={activeAction.showNoteInput}
          notePlaceholder={activeAction.notePlaceholder}
          isPending={isPending}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
}
