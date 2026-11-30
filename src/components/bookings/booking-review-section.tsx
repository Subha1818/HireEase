"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { ReviewCard } from "@/components/reviews/review-card";
import { ReviewDialog } from "@/components/reviews/review-dialog";
import { Button } from "@/components/ui/button";

interface BookingReviewSectionProps {
  bookingId: string;
  hirerName: string | null;
  hirerImage: string | null;
  review: {
    id: string;
    rating: number;
    comment: string | null;
    providerReply: string | null;
    repliedAt: Date | null;
    createdAt: Date;
    isHidden: boolean;
  } | null;
  editable: boolean;
  viewerIsHirer: boolean;
}

export function BookingReviewSection({
  bookingId,
  hirerName,
  hirerImage,
  review,
  editable,
  viewerIsHirer,
}: BookingReviewSectionProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  if (!review) {
    if (!viewerIsHirer) return null;
    return (
      <div className="space-y-3 border-t border-border pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4">
          <div>
            <p className="font-semibold text-base font-bold text-ink">
              How was your experience?
            </p>
            <p className="text-xs font-medium text-ink/80">
              Your review helps other families choose trusted help.
            </p>
          </div>
          <Button type="button" size="sm" onClick={() => setDialogOpen(true)}>
            <Star className="h-4 w-4" strokeWidth={2} />
            <span>Rate this booking</span>
          </Button>
        </div>

        <ReviewDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          bookingId={bookingId}
        />
      </div>
    );
  }

  return (
    <div className="space-y-3 border-t border-border pt-6">
      <h2 className="font-semibold text-lg font-bold text-ink">Your review</h2>
      <ReviewCard
        review={{
          ...review,
          hirerName,
          hirerImage,
        }}
        canEdit={viewerIsHirer && editable}
        onEdit={() => setDialogOpen(true)}
      />

      {viewerIsHirer && editable && (
        <ReviewDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          bookingId={bookingId}
          existingReview={review}
        />
      )}
    </div>
  );
}
