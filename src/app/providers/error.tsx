"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ProvidersError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-4 py-12">
      <Card className="max-w-md space-y-4 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[10px] border-2 border-ink bg-tomato text-white shadow-poster-sm">
          <AlertTriangle className="h-6 w-6" strokeWidth={2} />
        </div>
        <h1 className="font-heading text-2xl font-extrabold text-ink">
          Could not load providers
        </h1>
        <p className="text-sm font-medium text-ink-muted">
          Something went wrong while fetching provider listings. Please try
          again.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button type="button" onClick={reset}>
            Try again
          </Button>
          <Link href="/">
            <Button variant="secondary">Back to home</Button>
          </Link>
        </div>
      </Card>
    </main>
  );
}
