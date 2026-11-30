import { Suspense } from "react";
import Link from "next/link";
import { auth } from "@/auth";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

async function NavbarActions() {
  const session = await auth();
  const user = session?.user;

  return (
    <>
      <div className="hidden md:flex items-center gap-3">
        {user ? (
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-lime-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            <Avatar src={user.image} name={user.name} size="sm" />
            <span>Dashboard</span>
          </Link>
        ) : (
          <Link href="/login">
            <Button variant="accent" size="sm">
              Login / Sign up
            </Button>
          </Link>
        )}
      </div>
      <MobileNav isLoggedIn={Boolean(user)} />
    </>
  );
}

function NavbarActionsFallback() {
  return (
    <div className="hidden md:flex items-center gap-3">
      <Link href="/login">
        <Button variant="accent" size="sm">
          Login / Sign up
        </Button>
      </Link>
    </div>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 h-[var(--nav-height)] border-b border-white/15 bg-ink text-white">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo inverted />

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          <Link
            href="/providers"
            className="text-sm font-medium text-white transition-colors hover:text-lime"
          >
            Find Providers
          </Link>
          <Link
            href="/#how-it-works"
            className="text-sm font-medium text-white transition-colors hover:text-lime"
          >
            How it works
          </Link>
          <Link
            href="/#services"
            className="text-sm font-medium text-white transition-colors hover:text-lime"
          >
            Services
          </Link>
        </nav>

        <Suspense fallback={<NavbarActionsFallback />}>
          <NavbarActions />
        </Suspense>
      </div>
    </header>
  );
}
