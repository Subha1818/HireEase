import { Suspense } from "react";
import { getFilterOptions, getProviders } from "@/lib/providers";
import { PageHeader } from "@/components/layout/page-header";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { FilterChips } from "@/components/providers/filter-chips";
import { Pagination } from "@/components/providers/pagination";
import { ProviderCard } from "@/components/providers/provider-card";
import { ProviderFilters } from "@/components/providers/provider-filters";
import { ProviderSortSelect } from "@/components/providers/provider-sort-select";
import { ProviderTypeTabs } from "@/components/providers/provider-type-tabs";
import { ProvidersEmptyState } from "@/components/providers/providers-empty-state";

interface ProvidersPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

async function ProvidersCatalog({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const rawParams = await searchParams;
  const [{ items, totalCount, page, totalPages, filters }, { cities }] =
    await Promise.all([getProviders(rawParams), getFilterOptions()]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
        <ProviderTypeTabs filters={filters} />
        <div className="flex flex-wrap items-center gap-4">
          <p className="text-sm font-medium text-text-secondary tabular-nums">
            {totalCount} {totalCount === 1 ? "provider" : "providers"}
          </p>
          <ProviderSortSelect filters={filters} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <ProviderFilters filters={filters} cities={cities} />
        </div>

        <div className="space-y-5 lg:col-span-9">
          <FilterChips filters={filters} />

          {items.length === 0 ? (
            <ProvidersEmptyState />
          ) : (
            <>
              <Stagger
                key={JSON.stringify(filters)}
                className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
              >
                {items.map((provider, index) => (
                  <StaggerItem key={provider.id} index={index}>
                    <ProviderCard provider={provider} />
                  </StaggerItem>
                ))}
              </Stagger>

              <Pagination
                page={page}
                totalPages={totalPages}
                filters={filters}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ProvidersLoadingGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div key={idx} className="hx-skeleton h-64 rounded-[14px]" />
      ))}
    </div>
  );
}

export default function ProvidersPage({ searchParams }: ProvidersPageProps) {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Drivers & Maids"
        description="Filter by city, locality, expected rate, experience, languages, and weekly availability."
      />

      <Suspense fallback={<ProvidersLoadingGrid />}>
        <ProvidersCatalog searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
