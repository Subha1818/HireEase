import { Suspense } from "react";
import { getFilterOptions, getProviders } from "@/lib/providers";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { FilterChips } from "@/components/providers/filter-chips";
import { Pagination } from "@/components/providers/pagination";
import { ProviderCard } from "@/components/providers/provider-card";
import { ProviderFilters } from "@/components/providers/provider-filters";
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
      <div className="flex flex-col gap-4 border-b-2 border-ink pb-6 sm:flex-row sm:items-center sm:justify-between">
        <ProviderTypeTabs filters={filters} />
        <p className="text-sm font-bold text-ink">
          {totalCount} {totalCount === 1 ? "provider" : "providers"} found
        </p>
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
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {items.map((provider) => (
                  <ProviderCard key={provider.id} provider={provider} />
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
            <div className="h-5 w-24 rounded-[6px] bg-sky" />
            <div className="mt-4 h-6 w-3/4 rounded-[6px] bg-paper" />
            <div className="mt-2 h-4 w-1/2 rounded-[6px] bg-paper" />
            <div className="mt-6 h-12 w-full rounded-[10px] bg-paper" />
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function ProvidersPage({ searchParams }: ProvidersPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Navbar />

      <section className="border-b-2 border-ink bg-sky">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            Find drivers and maids near you
          </h1>
          <p className="mt-2 max-w-2xl text-sm font-medium text-ink-muted sm:text-base">
            Filter by city, locality, expected rate, experience, languages, and
            weekly availability.
          </p>
        </div>
      </section>

      <main className="flex-1">
        <Suspense fallback={<ProvidersLoadingGrid />}>
          <ProvidersCatalog searchParams={searchParams} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
