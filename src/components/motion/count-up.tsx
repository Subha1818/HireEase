"use client";

interface CountUpProps {
  value: number;
  className?: string;
}

export function CountUp({ value, className }: CountUpProps) {
  return <span className={className}>{value.toLocaleString("en-IN")}</span>;
}
