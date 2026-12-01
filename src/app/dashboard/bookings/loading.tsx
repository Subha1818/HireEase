export default function DashboardBookingsLoading() {
  return (
    <div className="space-y-6">
      <div className="hx-skeleton h-16 w-72 rounded-2xl" />
      <div className="hx-skeleton h-11 w-96 rounded-full" />
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} className="hx-skeleton h-40 rounded-[20px]" />
        ))}
      </div>
    </div>
  );
}
