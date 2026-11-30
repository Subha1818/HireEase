import { Star } from "lucide-react";

interface RatingBreakdownProps {
  ratingAvg: number;
  ratingCount: number;
  breakdown: Record<1 | 2 | 3 | 4 | 5, number>;
}

export function RatingBreakdown({
  ratingAvg,
  ratingCount,
  breakdown,
}: RatingBreakdownProps) {
  return (
    <div className="grid grid-cols-1 gap-6 rounded-2xl border border-border bg-surface p-5 sm:grid-cols-12">
      <div className="flex flex-col justify-center sm:col-span-4">
        <div className="flex items-baseline gap-2">
          <span className="font-semibold text-4xl font-extrabold text-ink">
            {ratingCount > 0 ? ratingAvg.toFixed(1) : "New"}
          </span>
          {ratingCount > 0 && (
            <Star className="h-6 w-6 fill-taxi text-ink" strokeWidth={2} />
          )}
        </div>
        <p className="mt-1 text-xs font-bold text-muted-foreground">
          {ratingCount === 0
            ? "No reviews yet"
            : `Based on ${ratingCount} ${
                ratingCount === 1 ? "review" : "reviews"
              }`}
        </p>
      </div>

      <div className="space-y-2 sm:col-span-8">
        {([5, 4, 3, 2, 1] as const).map((star) => {
          const count = breakdown[star] ?? 0;
          const pct = ratingCount > 0 ? Math.round((count / ratingCount) * 100) : 0;
          return (
            <div key={star} className="flex items-center gap-3 text-xs font-bold">
              <span className="w-8 shrink-0 text-ink">{star} ★</span>
              <div className="h-3 flex-1 overflow-hidden rounded-full border border-border bg-white">
                <div
                  className="h-full bg-lime"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-8 shrink-0 text-right text-muted-foreground">
                {count}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
