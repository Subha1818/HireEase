import { BackButton } from "@/components/ui/back-button";
import { Card } from "@/components/ui/card";

export default function AdminProviderNotFound() {
  return (
    <div className="flex items-center justify-center px-4 py-16">
      <Card className="max-w-md space-y-4 p-8 text-center">
        <h1 className="font-semibold text-2xl font-extrabold text-ink">
          Provider not found
        </h1>
        <p className="text-sm font-medium text-muted-foreground">
          The requested provider profile does not exist.
        </p>
        <div className="flex justify-center pt-2">
          <BackButton fallbackHref="/" label="Back to home" variant="default" />
        </div>
      </Card>
    </div>
  );
}
