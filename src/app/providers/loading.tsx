import { Card } from "@/components/ui/card";

export default function ProvidersLoading() {
  return (
    <div className="flex flex-col bg-surface">
      <section className="border-b border-border bg-surface">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-9 w-72 rounded-full border border-border bg-white" />
          <div className="mt-3 h-5 w-96 max-w-full rounded-full bg-white/80" />
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="hidden lg:col-span-3 lg:block">
            <Card className="h-96 p-5">
              <div className="h-6 w-24 rounded-full bg-surface" />
              <div className="mt-4 h-10 w-full rounded-2xl bg-surface" />
              <div className="mt-4 h-10 w-full rounded-2xl bg-surface" />
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
            {Array.from({ length: 9 }).map((_, idx) => (
              <Card key={idx} className="h-72 p-5">
                <div className="h-5 w-24 rounded-full bg-surface" />
                <div className="mt-4 h-6 w-3/4 rounded-full bg-surface" />
                <div className="mt-2 h-4 w-1/2 rounded-full bg-surface" />
                <div className="mt-6 h-12 w-full rounded-2xl bg-surface" />
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
