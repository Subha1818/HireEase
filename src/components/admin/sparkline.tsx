interface SparklineProps {
  data: number[];
  className?: string;
}

export function Sparkline({ data, className = "text-slate-600" }: SparklineProps) {
  const safe = data.length > 0 ? data : [0, 0, 0, 0, 0, 0, 0];
  const max = Math.max(...safe, 1);
  const width = 84;
  const height = 28;
  const padding = 3;

  const points = safe
    .map((value, idx) => {
      const x =
        padding + (idx / Math.max(1, safe.length - 1)) * (width - padding * 2);
      const y =
        height - padding - (value / max) * (height - padding * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}
