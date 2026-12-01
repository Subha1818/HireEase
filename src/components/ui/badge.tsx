import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium leading-none",
  {
    variants: {
      variant: {
        default: "bg-status-accepted-bg text-status-accepted",
        lime: "bg-lime text-ink",
        pending: "bg-status-pending-bg text-status-pending",
        accepted: "bg-status-accepted-bg text-status-accepted",
        completed: "bg-status-completed-bg text-status-completed",
        danger: "bg-status-danger-bg text-status-danger",
        info: "bg-status-info-bg text-status-info",
        warning: "bg-status-pending-bg text-status-pending",
        tan: "border border-border bg-card text-foreground",
        slate: "border border-border bg-card text-foreground",
        ink: "bg-ink text-white",
        neutral: "border border-border bg-inset text-foreground",
        white: "border border-border bg-card text-foreground",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
