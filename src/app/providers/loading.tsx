import { Card } from "@/components/ui/card";

export default function ProvidersLoading() {
  return (
    <div className="flex flex-col">
      <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="hidden lg:col-span-3 lg:block">
            <Card className="h-96 space-y-4 p-5">
              <div className="hx-skeleton h-6 w-24 rounded-full" />
              <div className="hx-skeleton h-11 w-full rounded-2xl" />
              <div className="hx-skeleton h-11 w-full rounded-2xl" />
              <div className="hx-skeleton h-11 w-full rounded-2xl" />
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
            {Array.from({ length: 9 }).map((_, idx) => (
              <Card key={idx} className="h-72 space-y-4 p-5">
                <div className="hx-skeleton h-5 w-28 rounded-full" />
                <div className="hx-skeleton h-6 w-3/4 rounded-xl" />
                <div className="hx-skeleton h-4 w-1/2 rounded-xl" />
                <div className="hx-skeleton h-14 w-full rounded-2xl" />
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
