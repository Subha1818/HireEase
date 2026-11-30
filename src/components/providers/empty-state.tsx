import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <Card className="flex flex-col items-center justify-center p-10 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-[12px] border-2 border-ink bg-sky text-ink shadow-poster-sm">
        <SearchX className="h-6 w-6" strokeWidth={2} />
      </div>
      <h3 className="mt-4 font-heading text-xl font-bold text-ink">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm font-medium text-ink-muted leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button type="button" onClick={onAction} className="mt-6">
          {actionLabel}
        </Button>
      )}
    </Card>
  );
}
