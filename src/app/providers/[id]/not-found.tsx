import { SearchX } from "lucide-react";
import { BackButton } from "@/components/ui/back-button";
import { Card } from "@/components/ui/card";

export default function ProviderNotFound() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <Card className="max-w-md space-y-4 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-lime text-ink">
          <SearchX className="h-6 w-6" strokeWidth={2} />
        </div>
        <h1 className="font-semibold text-2xl font-extrabold text-ink">
          Provider not found
        </h1>
        <p className="text-sm font-medium text-muted-foreground">
          This profile may have been removed or the link is incorrect.
        </p>
        <div className="flex justify-center pt-2">
          <BackButton fallbackHref="/" label="Back to home" variant="default" />
        </div>
      </Card>
    </div>
  );
}
