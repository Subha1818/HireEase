import Link from "next/link";
import { SearchX } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ProviderNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <Card className="max-w-md space-y-4 p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[10px] border-2 border-ink bg-taxi text-ink shadow-poster-sm">
            <SearchX className="h-6 w-6" strokeWidth={2} />
          </div>
          <h1 className="font-heading text-2xl font-extrabold text-ink">
            Provider not found
          </h1>
          <p className="text-sm font-medium text-ink-muted">
            This profile may have been removed or the link is incorrect.
          </p>
          <div className="pt-2">
            <Link href="/providers">
              <Button>Browse all providers</Button>
            </Link>
          </div>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
