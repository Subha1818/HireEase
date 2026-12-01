import { Suspense } from "react";
import Link from "next/link";
import { auth } from "@/auth";
import { FloatingNavClient } from "@/components/layout/floating-nav-client";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

async function NavbarActions() {
  const session = await auth();
  const user = session?.user;

  return (
    <>
      <div className="hidden md:flex items-center shrink-0">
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
    <div className="hidden md:flex items-center shrink-0">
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
    <FloatingNavClient>
      <div className="relative flex items-center justify-between gap-3">
        <Logo inverted className="shrink-0" />

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          <Link
            href="/providers"
            className="whitespace-nowrap text-sm font-medium text-white transition-colors hover:text-lime"
          >
            Find Providers
          </Link>
          <Link
            href="/#how-it-works"
            className="hx-nav-secondary text-sm font-medium text-white transition-colors hover:text-lime"
          >
            How it works
          </Link>
          <Link
            href="/#services"
            className="hx-nav-secondary text-sm font-medium text-white transition-colors hover:text-lime"
          >
            Services
          </Link>
        </nav>

        <Suspense fallback={<NavbarActionsFallback />}>
          <NavbarActions />
        </Suspense>
      </div>
    </FloatingNavClient>
  );
}
