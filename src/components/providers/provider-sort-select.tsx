"use client";

import { useRouter } from "next/navigation";
import { SORT_OPTIONS, type ProviderFiltersState } from "@/lib/providers";
import { buildProviderHref } from "@/lib/provider-url";
import { Select } from "@/components/ui/select";

export function ProviderSortSelect({
  filters,
}: {
  filters: ProviderFiltersState;
}) {
  const router = useRouter();

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-semibold text-muted-foreground">Sort</span>
      <Select
        value={filters.sort}
        aria-label="Sort providers"
        className="h-9 w-44 rounded-full px-3 text-xs font-semibold"
        onChange={(e) => {
          const next = {
            ...filters,
            sort: e.target.value as ProviderFiltersState["sort"],
            page: 1,
          };
          router.push(buildProviderHref(next));
        }}
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>
    </div>
  );
}
