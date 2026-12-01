"use client";

import { cn } from "@/lib/utils";

interface PressableCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function PressableCard({
  children,
  className,
  ...props
}: PressableCardProps) {
  return (
    <div
      className={cn(
        "hx-card-interactive rounded-[20px] border border-border bg-card text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
