import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: EmptyStateProps) {
  return (
    <Card className="flex flex-col items-center justify-center p-10 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-inset">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="14" cy="14" r="8" stroke="var(--ink)" strokeWidth="2" />
          <path
            d="M20 20L27 27"
            stroke="var(--ink)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="14" cy="14" r="3" fill="var(--lime)" />
        </svg>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm font-medium text-muted-foreground leading-relaxed">
        {description}
      </p>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="mt-6">
          <Button>{actionLabel}</Button>
        </Link>
      )}
      {actionLabel && onAction && !actionHref && (
        <Button type="button" onClick={onAction} className="mt-6">
          {actionLabel}
        </Button>
      )}
    </Card>
  );
}
