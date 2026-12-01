export default function DashboardOverviewLoading() {
  return (
    <div className="space-y-6">
      <div className="hx-skeleton h-16 w-72 rounded-2xl" />
      <div className="hx-skeleton h-44 rounded-[24px]" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} className="hx-skeleton h-28 rounded-[20px]" />
        ))}
      </div>
      <div className="hx-skeleton h-52 rounded-[20px]" />
    </div>
  );
}
