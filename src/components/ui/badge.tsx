import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-[8px] border-2 border-ink px-2.5 py-1 text-xs font-bold leading-none shadow-[2px_2px_0_0_#1A1A1A]",
  {
    variants: {
      variant: {
        default: "bg-taxi text-ink -rotate-1",
        taxi: "bg-taxi text-ink -rotate-1",
        tomato: "bg-tomato text-white rotate-1",
        tram: "bg-tram text-white -rotate-1",
        sky: "bg-sky text-ink rotate-1",
        neutral: "bg-paper text-ink",
        white: "bg-white text-ink",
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
