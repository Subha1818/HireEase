import { DelayedLoader } from "@/components/ui/delayed-loader";

export default function AdminReviewsLoading() {
  return (
    <DelayedLoader
      variant="route"
      skeleton={
        <div className="space-y-6">
          <div className="hx-skeleton h-16 w-72 rounded-2xl" />
          <div className="hx-skeleton h-11 w-64 rounded-full" />
          <div className="hx-skeleton h-80 rounded-[24px]" />
        </div>
      }
    />
  );
}
