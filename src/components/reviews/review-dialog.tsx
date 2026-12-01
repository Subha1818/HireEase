"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createReviewAction, updateReviewAction } from "@/actions/reviews";
import { StarRating } from "@/components/reviews/star-rating";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

interface ReviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  bookingId: string;
  existingReview?: {
    id: string;
    rating: number;
    comment: string | null;
  } | null;
}

export function ReviewDialog({
  open,
  onOpenChange,
  bookingId,
  existingReview,
}: ReviewDialogProps) {
  const router = useRouter();
  const isEditing = Boolean(existingReview);

  const [rating, setRating] = useState<number>(existingReview?.rating ?? 5);
  const [comment, setComment] = useState<string>(existingReview?.comment ?? "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const result = existingReview
        ? await updateReviewAction({
            reviewId: existingReview.id,
            rating,
            comment,
          })
        : await createReviewAction({
            bookingId,
            rating,
            comment,
          });

      if (!result.success) {
        setError(result.error);
        return;
      }

      onOpenChange(false);
      router.refresh();
    } catch {
      setError("Could not save review. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogHeader>
        <DialogTitle>
          {isEditing ? "Edit your review" : "Rate this booking"}
        </DialogTitle>
        <DialogDescription>
          Share honest feedback about punctuality, reliability, and work
          quality.
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="space-y-2">
          <Label>Your rating</Label>
          <div>
            <StarRating value={rating} onChange={setRating} size="lg" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="review-comment">Comment (optional)</Label>
            <span className="text-xs font-bold text-muted-foreground">
              {comment.length}/500
            </span>
          </div>
          <textarea
            id="review-comment"
            rows={4}
            maxLength={500}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="What went well or what could be better?"
            className="w-full rounded-[10px] border border-border bg-card px-3.5 py-2.5 text-sm font-medium text-ink placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-2xl border border-border bg-danger px-3.5 py-2 text-xs font-bold text-white"
          >
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={isSubmitting}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="submit" size="sm" disabled={isSubmitting}>
            {isSubmitting
              ? "Saving..."
              : isEditing
              ? "Save changes"
              : "Submit review"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
