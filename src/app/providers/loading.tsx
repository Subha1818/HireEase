import { DelayedLoader } from "@/components/ui/delayed-loader";

export default function ProvidersLoading() {
  return (
    <DelayedLoader
      variant="route"
      skeleton={
        <div className="space-y-6">
          <div className="hx-skeleton h-16 w-72 rounded-2xl" />
          <div className="hx-skeleton h-10 w-full rounded-full" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="hx-skeleton h-64 rounded-[24px]" />
            ))}
          </div>
        </div>
      }
    />
  );
}
