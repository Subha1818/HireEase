"use client";

import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { SORT_OPTIONS, type ProviderFiltersState } from "@/lib/providers";
import { buildProviderHref } from "@/lib/provider-url";

export function ProviderSortSelect({
  filters,
}: {
  filters: ProviderFiltersState;
}) {
  const router = useRouter();

  return (
    <div className="relative inline-flex items-center gap-1.5 text-sm">
      <span className="text-[var(--dash-muted,var(--text-secondary))]">
        Sort:
      </span>
      <div className="relative">
        <select
          value={filters.sort}
          aria-label="Sort providers"
          onChange={(e) => {
            router.push(
              buildProviderHref({
                ...filters,
                sort: e.target.value as ProviderFiltersState["sort"],
                page: 1,
              })
            );
          }}
          className="appearance-none bg-transparent pr-5 text-sm font-semibold text-[var(--dash-ink,var(--ink))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-ink,var(--ink))] rounded-md cursor-pointer"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--dash-ink,var(--ink))]"
          strokeWidth={1.75}
        />
      </div>
    </div>
  );
}
