"use client";

import { useEffect, useState } from "react";
import { InfinityLoader } from "@/components/ui/infinity-loader";

interface DelayedLoaderProps {
  variant?: "workspace" | "route";
  skeleton?: React.ReactNode;
}

/**
 * Prevents loader flicker on fast loads (<150ms), holds the infinity loader
 * for >=500ms once shown, then cross-fades cleanly to the page skeleton.
 */
export function DelayedLoader({
  variant = "route",
  skeleton,
}: DelayedLoaderProps) {
  const [phase, setPhase] = useState<"wait" | "loader" | "skeleton">("wait");

  useEffect(() => {
    const showTimer = window.setTimeout(() => {
      setPhase("loader");
    }, 150);

    const skeletonTimer = skeleton
      ? window.setTimeout(() => {
          setPhase("skeleton");
        }, 650)
      : null;

    return () => {
      window.clearTimeout(showTimer);
      if (skeletonTimer !== null) {
        window.clearTimeout(skeletonTimer);
      }
    };
  }, [skeleton]);

  if (phase === "wait") {
    return variant === "workspace" ? (
      <div className="hx-dashboard min-h-screen bg-[var(--dash-bg)]" />
    ) : (
      <div className="min-h-[240px]" />
    );
  }

  if (phase === "skeleton" && skeleton) {
    return (
      <div className="transition-opacity duration-200 opacity-100">
        {skeleton}
      </div>
    );
  }

  if (variant === "workspace") {
    return (
      <div className="hx-dashboard flex min-h-screen items-center justify-center bg-[var(--dash-bg)] p-6">
        <div className="flex items-center justify-center rounded-[28px] bg-[var(--dash-ink)] p-10">
          <InfinityLoader size="lg" trackTone="dark" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[280px] items-center justify-center py-12">
      <div className="flex items-center justify-center rounded-[24px] bg-[var(--dash-ink)] px-10 py-8">
        <InfinityLoader size="md" trackTone="dark" />
      </div>
    </div>
  );
}
