import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface AvatarProps {
  src?: string | null;
  name?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: { box: "h-8 w-8 text-xs", px: 32 },
  md: { box: "h-10 w-10 text-sm", px: 40 },
  lg: { box: "h-14 w-14 text-base", px: 56 },
};

export function Avatar({ src, name, size = "md", className }: AvatarProps) {
  const { box, px } = sizeMap[size];
  const initials = (name ?? "U")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  if (src) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-[10px] border-2 border-ink bg-sky shadow-[2px_2px_0_0_#1A1A1A]",
          box,
          className
        )}
      >
        <Image
          src={src}
          alt={name ? `${name} profile photo` : "User profile photo"}
          width={px}
          height={px}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[10px] border-2 border-ink bg-taxi font-heading font-bold text-ink shadow-[2px_2px_0_0_#1A1A1A]",
        box,
        className
      )}
      aria-label={name ?? "User avatar"}
    >
      {initials || "U"}
    </div>
  );
}
