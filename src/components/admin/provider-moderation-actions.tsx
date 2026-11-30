"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { VerificationStatus } from "@prisma/client";
import { Check, X } from "lucide-react";
import {
  approveProviderAction,
  rejectProviderAction,
} from "@/actions/admin";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

interface ProviderModerationActionsProps {
  providerProfileId: string;
  currentStatus: VerificationStatus;
}

export function ProviderModerationActions({
  providerProfileId,
  currentStatus,
}: ProviderModerationActionsProps) {
  const router = useRouter();
  const [rejectOpen, setRejectOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleApprove() {
    setFeedback(null);
    setIsPending(true);
    try {
      const result = await approveProviderAction(providerProfileId);
      if (!result.success) {
        setFeedback({ type: "error", message: result.error });
        return;
      }
      setFeedback({ type: "success", message: "Provider marked as VERIFIED." });
      router.refresh();
    } catch {
      setFeedback({ type: "error", message: "Could not approve provider." });
    } finally {
      setIsPending(false);
    }
  }

  async function handleRejectSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);
    setIsPending(true);
    try {
      const result = await rejectProviderAction(providerProfileId, reason);
      if (!result.success) {
        setFeedback({ type: "error", message: result.error });
        return;
      }
      setRejectOpen(false);
      setReason("");
      setFeedback({ type: "success", message: "Provider marked as REJECTED." });
      router.refresh();
    } catch {
      setFeedback({ type: "error", message: "Could not reject provider." });
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        {currentStatus !== "VERIFIED" && (
          <Button
            type="button"
            variant="tram"
            disabled={isPending}
            onClick={handleApprove}
          >
            <Check className="h-4 w-4" strokeWidth={2} />
            <span>{isPending ? "Updating..." : "Approve provider"}</span>
          </Button>
        )}

        {currentStatus !== "REJECTED" && (
          <Button
            type="button"
            variant="tomato"
            disabled={isPending}
            onClick={() => {
              setFeedback(null);
              setRejectOpen(true);
            }}
          >
            <X className="h-4 w-4" strokeWidth={2} />
            <span>Reject</span>
          </Button>
        )}
      </div>

      {feedback && (
        <p
          role="status"
          className={`rounded-[10px] border-2 border-ink px-4 py-2.5 text-sm font-bold shadow-poster-sm ${
            feedback.type === "error"
              ? "bg-tomato text-white"
              : "bg-tram text-white"
          }`}
        >
          {feedback.message}
        </p>
      )}

      <Dialog open={rejectOpen} onOpenChange={setRejectOpen}>
        <DialogHeader>
          <DialogTitle>Reject provider profile</DialogTitle>
          <DialogDescription>
            Explain what needs to be updated. The provider will see this note
            and can edit and resubmit their profile.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleRejectSubmit} className="mt-4 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="reject-reason">Rejection reason</Label>
              <span className="text-xs font-bold text-ink-muted">
                {reason.length}/300
              </span>
            </div>
            <textarea
              id="reject-reason"
              rows={3}
              maxLength={300}
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g., Please add a clearer headline and list your local routes."
              className="w-full rounded-[10px] border-2 border-ink bg-white px-3.5 py-2.5 text-sm font-medium text-ink placeholder:text-ink-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taxi"
            />
          </div>

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={isPending}
              onClick={() => setRejectOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="tomato"
              size="sm"
              disabled={isPending}
            >
              {isPending ? "Rejecting..." : "Confirm reject"}
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
