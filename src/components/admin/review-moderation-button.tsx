"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { toggleReviewVisibilityAction } from "@/actions/admin";
import { Button } from "@/components/ui/button";

interface ReviewModerationButtonProps {
  reviewId: string;
  isHidden: boolean;
}

export function ReviewModerationButton({
  reviewId,
  isHidden,
}: ReviewModerationButtonProps) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  async function handleToggle() {
    setIsPending(true);
    try {
      await toggleReviewVisibilityAction(reviewId, !isHidden);
      router.refresh();
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Button
      type="button"
      size="sm"
      variant={isHidden ? "accent" : "danger"}
      disabled={isPending}
      onClick={handleToggle}
    >
      {isHidden ? (
        <>
          <Eye className="h-3.5 w-3.5" strokeWidth={2} />
          <span>{isPending ? "Updating..." : "Unhide"}</span>
        </>
      ) : (
        <>
          <EyeOff className="h-3.5 w-3.5" strokeWidth={2} />
          <span>{isPending ? "Updating..." : "Hide"}</span>
        </>
      )}
    </Button>
  );
}
