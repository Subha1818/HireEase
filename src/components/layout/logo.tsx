import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  inverted?: boolean;
}

export function Logo({ className, inverted = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group relative inline-flex flex-col items-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taxi rounded-[6px]",
        className
      )}
    >
      <span
        className={cn(
          "font-heading text-2xl font-extrabold tracking-tight leading-none",
          inverted ? "text-paper" : "text-ink"
        )}
      >
        HireEase
      </span>
      <svg
        width="88"
        height="8"
        viewBox="0 0 88 8"
        fill="none"
        aria-hidden="true"
        className="mt-0.5"
      >
        <path
          d="M2 5.5C22 1.5 58 1.5 86 4.5"
          stroke="#FFB400"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </Link>
  );
}
