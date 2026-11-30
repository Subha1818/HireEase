"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toggleProviderAvailability } from "@/actions/provider-profile";
import { cn } from "@/lib/utils";

interface AvailabilityToggleProps {
  initialAvailable: boolean;
}

export function AvailabilityToggle({
  initialAvailable,
}: AvailabilityToggleProps) {
  const router = useRouter();
  const [available, setAvailable] = useState(initialAvailable);
  const [isPending, startTransition] = useTransition();
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  function handleToggle() {
    const next = !available;
    setAvailable(next);
    setToast(null);

    startTransition(async () => {
      const result = await toggleProviderAvailability(next);
      if (!result.success) {
        setAvailable(!next);
        setToast({ type: "error", message: result.error });
        return;
      }

      setToast({
        type: "success",
        message: next
          ? "You are now marked as available for new requests."
          : "Your profile is now paused.",
      });
      router.refresh();
    });
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-4 rounded-[12px] border-2 border-ink bg-white p-4 shadow-poster-sm">
        <div className="space-y-0.5">
          <p className="font-heading text-sm font-bold text-ink">
            {available ? "Available for new requests" : "Profile paused"}
          </p>
          <p className="text-xs font-medium text-ink-muted">
            Switch this off whenever you are booked or away.
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={available}
          disabled={isPending}
          onClick={handleToggle}
          className={cn(
            "relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 border-ink transition-colors disabled:opacity-60",
            available ? "bg-tram" : "bg-paper"
          )}
        >
          <span
            className={cn(
              "inline-block h-5 w-5 rounded-full border-2 border-ink bg-white transition-transform",
              available ? "translate-x-5" : "translate-x-0.5"
            )}
          />
        </button>
      </div>

      {toast && (
        <div
          role="status"
          className={cn(
            "rounded-[10px] border-2 border-ink px-3.5 py-2 text-xs font-bold shadow-poster-sm",
            toast.type === "error"
              ? "bg-tomato text-white"
              : "bg-tram text-white"
          )}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}
