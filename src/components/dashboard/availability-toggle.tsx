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
      <div className="flex flex-col gap-4 rounded-[14px] border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-[15px] leading-[22px] font-semibold text-ink">
            {available ? "You are visible to hirers" : "Your profile is paused"}
          </p>
          <p className="text-xs leading-4 font-medium text-text-secondary">
            {available
              ? "Families in your city can find your profile and send hire requests."
              : "Turn this on whenever you are ready to accept new requests."}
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
            "relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border p-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 disabled:opacity-60 cursor-pointer",
            available
              ? "border-ink bg-lime"
              : "border-border-strong bg-inset"
          )}
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
            className={cn(
              "h-5 w-5 rounded-full",
              available ? "ml-auto bg-ink" : "mr-auto bg-text-secondary"
            )}
          />
        </button>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            role="status"
            className={cn(
              "hx-floating-shadow fixed bottom-5 right-5 z-40 rounded-[14px] border px-4 py-3 text-sm font-medium",
              toast.type === "error"
                ? "border-status-danger/25 bg-status-danger-bg text-status-danger"
                : "border-border bg-card text-ink"
            )}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
