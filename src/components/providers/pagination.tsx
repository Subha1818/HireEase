"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProviderFiltersState } from "@/lib/providers";
import { buildProviderHref } from "@/lib/provider-url";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPages: number;
  filters: ProviderFiltersState;
}

export function Pagination({ page, totalPages, filters }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-center gap-2 pt-4"
    >
      {page > 1 ? (
        <Link
          href={buildProviderHref({ ...filters, page: page - 1 })}
          className="inline-flex h-10 items-center gap-1 rounded-[10px] border-2 border-ink bg-white px-3 text-sm font-bold text-ink shadow-poster-sm transition-colors hover:bg-taxi"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2} />
          <span>Prev</span>
        </Link>
      ) : (
        <span className="inline-flex h-10 items-center gap-1 rounded-[10px] border-2 border-ink bg-white/60 px-3 text-sm font-bold text-ink-muted opacity-50">
          <ChevronLeft className="h-4 w-4" strokeWidth={2} />
          <span>Prev</span>
        </span>
      )}

      {pages.map((num) => (
        <Link
          key={num}
          href={buildProviderHref({ ...filters, page: num })}
          aria-current={num === page ? "page" : undefined}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-[10px] border-2 border-ink text-sm font-bold transition-colors",
            num === page
              ? "bg-taxi text-ink shadow-poster-sm"
              : "bg-white text-ink hover:bg-sky"
          )}
        >
          {num}
        </Link>
      ))}

      {page < totalPages ? (
        <Link
          href={buildProviderHref({ ...filters, page: page + 1 })}
          className="inline-flex h-10 items-center gap-1 rounded-[10px] border-2 border-ink bg-white px-3 text-sm font-bold text-ink shadow-poster-sm transition-colors hover:bg-taxi"
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" strokeWidth={2} />
        </Link>
      ) : (
        <span className="inline-flex h-10 items-center gap-1 rounded-[10px] border-2 border-ink bg-white/60 px-3 text-sm font-bold text-ink-muted opacity-50">
          <span>Next</span>
          <ChevronRight className="h-4 w-4" strokeWidth={2} />
        </span>
      )}
    </nav>
  );
}
