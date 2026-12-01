export default function AdminOverviewLoading() {
  return (
    <div className="space-y-6">
      <div className="hx-skeleton h-16 w-72 rounded-2xl" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="hx-skeleton h-28 rounded-[20px]" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="hx-skeleton h-72 rounded-[20px] lg:col-span-7" />
        <div className="hx-skeleton h-72 rounded-[20px] lg:col-span-5" />
      </div>
    </div>
  );
}
