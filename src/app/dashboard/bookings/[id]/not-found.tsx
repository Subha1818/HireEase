import Link from "next/link";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function BookingNotFound() {
  return (
    <div className="min-h-screen bg-paper">
      <DashboardHeader />
      <main className="flex items-center justify-center px-4 py-16">
        <Card className="max-w-md space-y-4 p-8 text-center">
          <h1 className="font-heading text-2xl font-extrabold text-ink">
            Booking not found
          </h1>
          <p className="text-sm font-medium text-ink-muted">
            This booking does not exist or you do not have permission to view
            it.
          </p>
          <div className="pt-2">
            <Link href="/dashboard/bookings">
              <Button>Back to bookings</Button>
            </Link>
          </div>
        </Card>
      </main>
    </div>
  );
}
