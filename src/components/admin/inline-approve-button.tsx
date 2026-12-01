"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { approveProviderAction } from "@/actions/admin";
import { Button } from "@/components/ui/button";

export function InlineApproveButton({
  providerProfileId,
}: {
  providerProfileId: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleApprove() {
    setLoading(true);
    try {
      const res = await approveProviderAction(providerProfileId);
      if (res.success) {
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      type="button"
      variant="default"
      size="sm"
      loading={loading}
      onClick={handleApprove}
    >
      <Check className="h-3.5 w-3.5" strokeWidth={2} />
      <span>Approve</span>
    </Button>
  );
}
