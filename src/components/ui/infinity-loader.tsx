import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface InfinityLoaderProps {
  size?: "sm" | "md" | "lg";
  trackTone?: "light" | "dark";
  className?: string;
}

const SIZE_MAP = {
  sm: "h-4 w-8",
  md: "h-10 w-20",
  lg: "h-[64px] w-[128px]",
} as const;

const FIGURE_8_PATH =
  "M30 30 C30 12 50 12 60 30 C70 48 90 48 90 30 C90 12 70 12 60 30 C50 48 30 48 30 30 Z";

export function InfinityLoader({
  size = "md",
  trackTone = "light",
  className,
}: InfinityLoaderProps) {
  const strokeWidth = size === "sm" ? 8 : size === "md" ? 6 : 5.5;
  const trackColor =
    trackTone === "dark"
      ? "color-mix(in srgb, #FFFFFF 22%, transparent)"
      : "color-mix(in srgb, var(--ink) 22%, transparent)";

  return (
    <span
      role="status"
      aria-live="polite"
      className={cn("inline-flex items-center justify-center", className)}
    >
      <svg
        viewBox="0 0 120 60"
        fill="none"
        aria-hidden="true"
        className={cn("shrink-0", SIZE_MAP[size])}
      >
        {/* Dim figure-8 track */}
        <path
          d={FIGURE_8_PATH}
          pathLength={100}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
        />

        {/* Subtle ink contrast backing on light backgrounds so neon lime pops cleanly */}
        {trackTone === "light" && (
          <path
            d={FIGURE_8_PATH}
            pathLength={100}
            stroke="var(--ink)"
            strokeOpacity={0.65}
            strokeWidth={strokeWidth + 1.5}
            strokeLinecap="round"
            fill="none"
            className="hx-trail"
            style={{ "--l": 18 } as CSSProperties}
          />
        )}

        {/* 3 overlapping neon lime tail layers */}
        <path
          d={FIGURE_8_PATH}
          pathLength={100}
          stroke="var(--lime)"
          strokeOpacity={0.3}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          className="hx-trail"
          style={{ "--l": 36 } as CSSProperties}
        />
        <path
          d={FIGURE_8_PATH}
          pathLength={100}
          stroke="var(--lime)"
          strokeOpacity={0.65}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          className="hx-trail"
          style={{ "--l": 22 } as CSSProperties}
        />
        <path
          d={FIGURE_8_PATH}
          pathLength={100}
          stroke="var(--lime)"
          strokeOpacity={1}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          className="hx-trail"
          style={{ "--l": 10 } as CSSProperties}
        />
      </svg>
      <span className="sr-only">Loading</span>
    </span>
  );
}
