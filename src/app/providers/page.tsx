import { Suspense } from "react";
import { getFilterOptions, getProviders } from "@/lib/providers";
import { PageHeader } from "@/components/layout/page-header";
import { DashboardProviderCard } from "@/components/providers/dashboard-provider-card";
import { Pagination } from "@/components/providers/pagination";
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
      <PageHeader
        title="Find drivers & maids"
        description={`${totalCount} verified ${
          totalCount === 1 ? "provider" : "providers"
        } in your city`}
      />

      <div className="space-y-4">
        {/* Toolbar row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ProviderTypeTabs filters={filters} />
          <ProviderSortSelect filters={filters} />
        </div>

        {/* Horizontal chip bar (desktop) / bottom sheet trigger (mobile) */}
        <ProviderFilters filters={filters} cities={cities} />
      </div>

      {items.length === 0 ? (
        <ProvidersEmptyState />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {items.map((provider) => (
              <DashboardProviderCard key={provider.id} provider={provider} />
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            filters={filters}
          />
        </>
      )}
    </div>
  );
}

function ProvidersLoadingGrid() {
  return (
    <div className="space-y-6">
      <div className="hx-skeleton h-16 w-72 rounded-2xl" />
      <div className="hx-skeleton h-10 w-full rounded-full" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="hx-skeleton h-64 rounded-[24px]" />
        ))}
      </div>
    </div>
  );
}

export default function ProvidersPage({ searchParams }: ProvidersPageProps) {
  return (
    <Suspense fallback={<ProvidersLoadingGrid />}>
      <ProvidersCatalog searchParams={searchParams} />
    </Suspense>
  );
}
