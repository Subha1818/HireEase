import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold leading-none",
  {
    variants: {
      variant: {
        default: "bg-lime text-ink",
        lime: "bg-lime text-ink",
        tan: "bg-tan-100 text-tan-700",
        slate: "bg-slate-100 text-slate-700",
        warning: "bg-warning-soft text-ink",
        ink: "bg-ink text-white",
        danger: "bg-danger-soft text-danger",
        neutral: "border border-border bg-inset text-foreground",
        white: "border border-border bg-card text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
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
