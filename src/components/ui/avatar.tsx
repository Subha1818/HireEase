import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface AvatarProps {
  src?: string | null;
  name?: string | null;
  size?: "sm" | "md" | "lg" | "xl";
  onlineDot?: boolean;
  className?: string;
}

const sizeMap = {
  sm: { box: "h-8 w-8 text-xs", px: 32, dot: "h-2.5 w-2.5" },
  md: { box: "h-10 w-10 text-sm", px: 40, dot: "h-2.5 w-2.5" },
  lg: { box: "h-14 w-14 text-base", px: 56, dot: "h-3 w-3" },
  xl: { box: "h-16 w-16 text-lg", px: 64, dot: "h-3.5 w-3.5" },
};

export function Avatar({
  src,
  name,
  size = "md",
  onlineDot = false,
  className,
}: AvatarProps) {
  const { box, px, dot } = sizeMap[size];
  const initials = (name ?? "U")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <div className={cn("relative inline-flex shrink-0", box, className)}>
      {src ? (
        <div className="h-full w-full overflow-hidden rounded-full border border-[var(--dash-border,var(--border))] bg-[var(--dash-bg,var(--canvas))]">
          <Image
            src={src}
            alt={name ? `${name} profile photo` : "User profile photo"}
            width={px}
            height={px}
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div
          className="inline-flex h-full w-full items-center justify-center rounded-full bg-[var(--dash-lime,var(--lime))] font-semibold text-[var(--dash-ink,var(--ink))]"
          aria-label={name ?? "User avatar"}
        >
          {initials || "U"}
        </div>
      )}

      {onlineDot && (
        <span
          aria-label="Available now"
          className={cn(
            "absolute bottom-0 right-0 rounded-full border-2 border-[var(--dash-surface,var(--card))] bg-[var(--dash-success,var(--lime-text))]",
            dot
          )}
        />
      )}
    </div>
  );
}
