import { Suspense } from "react";
import { getFilterOptions, getProviders } from "@/lib/providers";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { FilterChips } from "@/components/providers/filter-chips";
import { Pagination } from "@/components/providers/pagination";
import { ProviderCard } from "@/components/providers/provider-card";
import { ProviderFilters } from "@/components/providers/provider-filters";
import { ProviderSortSelect } from "@/components/providers/provider-sort-select";
import { ProviderTypeTabs } from "@/components/providers/provider-type-tabs";
import { ProvidersEmptyState } from "@/components/providers/providers-empty-state";
import { Card } from "@/components/ui/card";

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
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
        <ProviderTypeTabs filters={filters} />
        <div className="flex flex-wrap items-center gap-4">
          <p className="text-sm font-bold text-ink">
            {totalCount} {totalCount === 1 ? "provider" : "providers"} found
          </p>
          <ProviderSortSelect filters={filters} />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <ProviderFilters filters={filters} cities={cities} />
        </div>

        <div className="space-y-6 lg:col-span-9">
          <FilterChips filters={filters} />

          {items.length === 0 ? (
            <ProvidersEmptyState />
          ) : (
            <>
              <Stagger
                key={JSON.stringify(filters)}
                className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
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
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <Card key={idx} className="h-72 p-5">
            <div className="h-5 w-24 rounded-full bg-canvas" />
            <div className="mt-4 h-6 w-3/4 rounded-full bg-canvas" />
            <div className="mt-2 h-4 w-1/2 rounded-full bg-canvas" />
            <div className="mt-6 h-12 w-full rounded-2xl bg-canvas" />
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function ProvidersPage({ searchParams }: ProvidersPageProps) {
  return (
    <div className="flex flex-col bg-canvas">
      <section className="border-b border-border bg-canvas">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="font-semibold text-3xl font-extrabold text-ink sm:text-4xl">
            Find drivers and maids near you
          </h1>
          <p className="mt-2 max-w-2xl text-sm font-medium text-muted-foreground sm:text-base">
            Filter by city, locality, expected rate, experience, languages, and
            weekly availability.
          </p>
        </div>
      </section>

      <Suspense fallback={<ProvidersLoadingGrid />}>
        <ProvidersCatalog searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
