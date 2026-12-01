import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full text-sm font-semibold transition-[transform,background-color,border-color,color] duration-200 ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97] cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-ink text-white before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-lime before:transition-transform before:duration-300 before:ease-[var(--ease-out)] hover:text-ink hover:before:scale-x-100 [&>*]:relative [&>*]:z-10",
        secondary:
          "border border-border bg-card text-ink hover:-translate-y-px hover:border-ink hover:bg-canvas",
        outline:
          "border border-border bg-card text-ink hover:-translate-y-px hover:border-ink hover:bg-canvas",
        accent:
          "bg-lime text-ink hover:-translate-y-px hover:bg-lime-hover",
        danger: "bg-danger text-white hover:bg-danger/90",
        ghost: "text-ink hover:bg-canvas",
        link: "text-ink underline underline-offset-4 hover:text-lime-text",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 px-4 text-sm",
        lg: "h-12 px-6 text-base",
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
  ({ className, variant, size, loading = false, disabled, children, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
