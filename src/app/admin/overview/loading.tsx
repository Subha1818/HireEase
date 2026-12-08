import { DelayedLoader } from "@/components/ui/delayed-loader";

export default function AdminOverviewLoading() {
  return (
    <DelayedLoader
      variant="route"
      skeleton={
        <div className="space-y-6">
          <div className="hx-skeleton h-14 w-64 rounded-2xl" />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="hx-skeleton h-28 rounded-[24px]" />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="hx-skeleton h-72 rounded-[24px] lg:col-span-7" />
            <div className="hx-skeleton h-72 rounded-[24px] lg:col-span-5" />
          </div>
        </div>
      }
    />
  );
}
