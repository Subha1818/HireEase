import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionProps {
  title: string;
  linkLabel?: string;
  linkHref?: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({
  title,
  linkLabel,
  linkHref,
  children,
  className,
}: SectionProps) {
  return (
    <section className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        {linkLabel && linkHref && (
          <Link
            href={linkHref}
            className="inline-flex items-center gap-1 text-sm font-semibold text-ink underline-offset-4 hover:text-lime-text hover:underline"
          >
            <span>{linkLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
