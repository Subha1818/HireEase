"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MessageSquareReply, Pencil } from "lucide-react";
import { replyToReviewAction } from "@/actions/reviews";
import { StarRating } from "@/components/reviews/star-rating";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ReviewCardProps {
  review: {
    id: string;
    rating: number;
    comment: string | null;
    providerReply: string | null;
    repliedAt: Date | null;
    createdAt: Date;
    hirerName: string | null;
    hirerImage: string | null;
  };
  canEdit?: boolean;
  onEdit?: () => void;
  canReply?: boolean;
}

function formatDate(d: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(d));
}

export function ReviewCard({
  review,
  canEdit = false,
  onEdit,
  canReply = false,
}: ReviewCardProps) {
  const router = useRouter();
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleReplySubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const result = await replyToReviewAction({
        reviewId: review.id,
        reply: replyText,
      });
      if (!result.success) {
        setError(result.error);
        return;
      }
      setReplyOpen(false);
      setReplyText("");
      router.refresh();
    } catch {
      setError("Could not post reply.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="space-y-4 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar
            src={review.hirerImage}
            name={review.hirerName}
            size="sm"
          />
          <div>
            <p className="text-sm font-bold text-ink">
              {review.hirerName ?? "Hirer"}
            </p>
            <p className="text-xs font-medium text-muted-foreground">
              {formatDate(review.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <StarRating value={review.rating} size="sm" />
          {canEdit && onEdit && (
            <Button type="button" variant="secondary" size="sm" onClick={onEdit}>
              <Pencil className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Edit</span>
            </Button>
          )}
        </div>
      </div>

      {review.comment && (
        <p className="text-sm font-medium leading-relaxed text-ink">
          {review.comment}
        </p>
      )}

      {review.providerReply && (
        <div className="rounded-2xl border border-border bg-canvas p-3.5">
          <p className="text-xs font-bold text-ink">
            Provider reply
            {review.repliedAt ? ` · ${formatDate(review.repliedAt)}` : ""}
          </p>
          <p className="mt-1 text-sm font-medium text-ink">
            {review.providerReply}
          </p>
        </div>
      )}

      {canReply && !review.providerReply && !replyOpen && (
        <div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setReplyOpen(true)}
          >
            <MessageSquareReply className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Reply</span>
          </Button>
        </div>
      )}

      {canReply && replyOpen && !review.providerReply && (
        <form onSubmit={handleReplySubmit} className="space-y-3 border-t border-border pt-3">
          <textarea
            rows={2}
            maxLength={300}
            required
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write a polite reply (max 300 characters)..."
            className="w-full rounded-[10px] border border-border bg-card px-3 py-2 text-sm font-medium text-ink placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          />
          {error && <p className="text-xs font-semibold text-danger">{error}</p>}
          <div className="flex items-center gap-2">
            <Button type="submit" size="sm" disabled={isSubmitting}>
              {isSubmitting ? "Posting..." : "Post reply"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={isSubmitting}
              onClick={() => setReplyOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      )}
    </Card>
  );
}
