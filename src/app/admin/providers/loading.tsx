import { DelayedLoader } from "@/components/ui/delayed-loader";

export default function AdminProvidersLoading() {
  return (
    <DelayedLoader
      variant="route"
      skeleton={
        <div className="space-y-6">
          <div className="hx-skeleton h-16 w-72 rounded-2xl" />
          <div className="hx-skeleton h-11 w-80 rounded-full" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="hx-skeleton h-24 rounded-[24px]" />
              ))}
            </div>
            <div className="hidden lg:col-span-7 lg:block">
              <div className="hx-skeleton h-96 rounded-[24px]" />
            </div>
          </div>
        </div>
      }
    />
  );
}
