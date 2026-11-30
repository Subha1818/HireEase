"use client";

import { useRouter } from "next/navigation";
import { EmptyState } from "@/components/providers/empty-state";

export function ProvidersEmptyState() {
  const router = useRouter();

  return (
    <EmptyState
      title="No matching providers found"
      description="Try widening your city, rate range, or availability filters to see more drivers and maids."
      actionLabel="Clear all filters"
      onAction={() => router.push("/providers")}
    />
  );
}
