import { BackButton } from "@/components/ui/back-button";
import { Card } from "@/components/ui/card";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-4 py-16">
      <Card className="max-w-md space-y-4 p-8 text-center">
        <h1 className="font-semibold text-3xl font-extrabold text-ink">
          Page not found
        </h1>
        <p className="text-sm font-medium text-muted-foreground">
          The page you are looking for does not exist.
        </p>
        <div className="flex justify-center pt-2">
          <BackButton fallbackHref="/" label="Back to home" variant="default" />
        </div>
      </Card>
    </main>
  );
}
