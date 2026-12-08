import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { InfinityLoader } from "@/components/ui/infinity-loader";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-[var(--dash-radius-pill,10px)] text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink,var(--ink))] focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-ink text-white hover:bg-ink/90",
        secondary:
          "border border-border bg-card text-ink hover:border-border-strong hover:bg-inset",
        outline:
          "border border-border bg-card text-ink hover:border-border-strong hover:bg-inset",
        accent: "bg-lime text-ink hover:bg-lime-hover",
        landingCta:
          "rounded-full bg-ink text-white before:absolute before:inset-0 before:rounded-[inherit] before:origin-left before:scale-x-0 before:bg-lime before:transition-transform before:duration-300 before:ease-[var(--ease-out)] hover:text-ink hover:before:scale-x-100 [&>*]:relative [&>*]:z-10",
        danger: "bg-danger text-white hover:bg-danger/90",
        ghost: "text-ink hover:bg-card/80",
        link: "text-ink underline underline-offset-4 hover:text-lime-text",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3.5 text-sm",
        lg: "h-11 px-5 text-sm font-semibold",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      loading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <InfinityLoader
            size="sm"
            trackTone={
              variant === "secondary" ||
              variant === "outline" ||
              variant === "accent" ||
              variant === "ghost"
                ? "light"
                : "dark"
            }
          />
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
