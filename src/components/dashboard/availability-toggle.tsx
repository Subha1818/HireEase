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
    <>
      <div className="flex flex-col gap-4 rounded-[var(--dash-radius-card,24px)] border border-[var(--dash-border)] bg-[var(--dash-surface)] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3 sm:items-center">
          <span
            className={cn(
              "mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full sm:mt-0",
              available ? "bg-[var(--dash-success)]" : "bg-[var(--dash-muted)]"
            )}
            aria-hidden="true"
          />
          <div>
            <p className="text-[15px] font-semibold text-[var(--dash-ink)]">
              {available
                ? "You are visible to hirers"
                : "Your profile is paused"}
            </p>
            <p className="text-xs text-[var(--dash-muted)]">
              {available
                ? "Families in your city can find your profile and send requests."
                : "Turn this on whenever you are ready to accept new requests."}
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={available}
          aria-label="Toggle profile visibility"
          disabled={isPending}
          onClick={handleToggle}
          className={cn(
            "inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-full px-5 py-1.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink)] focus-visible:ring-offset-2 disabled:opacity-60 cursor-pointer",
            available
              ? "bg-[var(--dash-lime)] text-[var(--dash-ink)] hover:bg-[var(--dash-lime-hover)]"
              : "border border-[var(--dash-border)] bg-[var(--dash-bg)] text-[var(--dash-ink)] hover:border-[var(--dash-border-strong)]"
          )}
        >
          {available ? "Visible" : "Paused"}
        </button>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            role="status"
            className={cn(
              "hx-floating-shadow fixed bottom-20 right-5 z-40 rounded-2xl border px-4 py-3 text-sm font-medium md:bottom-5",
              toast.type === "error"
                ? "border-status-danger/25 bg-status-danger-bg text-status-danger"
                : "border-[var(--dash-border)] bg-[var(--dash-surface)] text-[var(--dash-ink)]"
            )}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
