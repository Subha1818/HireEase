import { DelayedLoader } from "@/components/ui/delayed-loader";

export default function DashboardOverviewLoading() {
  return (
    <DelayedLoader
      variant="route"
      skeleton={
        <div className="space-y-6">
          <div className="hx-skeleton h-14 w-64 rounded-2xl" />
          <div className="hx-skeleton h-44 rounded-[28px]" />
          <div className="hx-skeleton h-20 rounded-[24px]" />
          <div className="hx-skeleton h-48 rounded-[24px]" />
        </div>
      }
    />
  );
}
