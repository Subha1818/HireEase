"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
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
          ? "You are now visible to hirers."
          : "Your profile is now hidden from search.",
      });
      router.refresh();
    });
  }

  return (
    <div className="space-y-3">
      <div
        className={cn(
          "flex flex-col gap-4 rounded-[20px] border p-5 transition-colors duration-200 sm:flex-row sm:items-center sm:justify-between",
          available
            ? "border-ink bg-lime text-ink"
            : "border-border bg-card text-foreground"
        )}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "h-2.5 w-2.5 rounded-full",
                available
                  ? "hx-pulse-dot bg-ink"
                  : "bg-muted-foreground"
              )}
              aria-hidden="true"
            />
            <p className="text-base font-semibold">
              {available
                ? "You are visible to hirers"
                : "Your profile is paused"}
            </p>
          </div>
          <p
            className={cn(
              "text-xs font-medium",
              available ? "text-ink/80" : "text-muted-foreground"
            )}
          >
            {available
              ? "Verified families in your city can find your profile and send hire requests."
              : "Turn this back on whenever you are ready to accept new requests."}
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={available}
          aria-label="Toggle profile visibility"
          disabled={isPending}
          onClick={handleToggle}
          className={cn(
            "relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border border-ink p-1 transition-colors disabled:opacity-60",
            available ? "justify-end bg-ink" : "justify-start bg-canvas"
          )}
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
            className={cn(
              "inline-block h-6 w-6 rounded-full",
              available ? "bg-lime" : "bg-ink"
            )}
          />
        </button>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            role="status"
            className={cn(
              "fixed bottom-5 right-5 z-50 rounded-2xl border px-4 py-3 text-xs font-semibold shadow-lg",
              toast.type === "error"
                ? "border-danger bg-danger-soft text-danger"
                : "border-ink bg-ink text-white"
            )}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
