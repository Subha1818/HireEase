import { DelayedLoader } from "@/components/ui/delayed-loader";

export default function DashboardReviewsLoading() {
  return (
    <DelayedLoader
      variant="route"
      skeleton={
        <div className="space-y-6">
          <div className="hx-skeleton h-16 w-64 rounded-2xl" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="hx-skeleton h-72 rounded-[24px] lg:col-span-4" />
            <div className="space-y-4 lg:col-span-8">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="hx-skeleton h-36 rounded-[24px]" />
              ))}
            </div>
          </div>
        </div>
      }
    />
  );
}
