import { Suspense } from "react";
import Link from "next/link";
import { auth } from "@/auth";
import { getPendingBookingsCountForProvider } from "@/lib/bookings";
import { Logo } from "@/components/layout/logo";

async function DashboardNavLinks() {
  const session = await auth();
  const user = session?.user;
  const isProvider = user?.role === "PROVIDER";
  const pendingCount =
    isProvider && user?.id
      ? await getPendingBookingsCountForProvider(user.id)
      : 0;

  return (
    <nav
      aria-label="Dashboard navigation"
      className="flex flex-wrap items-center gap-5 text-sm font-semibold text-ink"
    >
      <Link href="/dashboard" className="underline-offset-4 hover:underline">
        Overview
      </Link>

      <Link
        href="/dashboard/bookings"
        className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
      >
        <span>Bookings</span>
        {isProvider && pendingCount > 0 && (
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-[6px] border-2 border-ink bg-taxi px-1.5 text-xs font-bold text-ink">
            {pendingCount}
          </span>
        )}
      </Link>

      {isProvider && (
        <Link
          href="/dashboard/profile"
          className="underline-offset-4 hover:underline"
        >
          My Profile
        </Link>
      )}

      <Link
        href="/"
        className="text-ink-muted underline-offset-4 hover:text-ink hover:underline"
      >
        Home
      </Link>
    </nav>
  );
}

export function DashboardHeader() {
  return (
    <header className="border-b-2 border-ink bg-paper">
      <div className="mx-auto flex min-h-[70px] max-w-4xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        <Suspense
          fallback={
            <div className="flex items-center gap-5 text-sm font-semibold text-ink">
              <Link href="/dashboard">Overview</Link>
              <Link href="/dashboard/bookings">Bookings</Link>
            </div>
          }
        >
          <DashboardNavLinks />
        </Suspense>
      </div>
    </header>
  );
}
