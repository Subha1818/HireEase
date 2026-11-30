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
            className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-surface px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
          >
            <Avatar src={user.image} name={user.name} size="sm" />
            <span>Dashboard</span>
          </Link>
        ) : (
          <Link href="/login">
            <Button size="sm">Login / Sign up</Button>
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
        <Button size="sm">Login / Sign up</Button>
      </Link>
    </div>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          <Link
            href="/"
            className="text-sm font-medium text-foreground-secondary transition-colors hover:text-foreground"
          >
            Home
          </Link>
          <Link
            href="/#how-it-works"
            className="text-sm font-medium text-foreground-secondary transition-colors hover:text-foreground"
          >
            How it works
          </Link>
          <Link
            href="/#services"
            className="text-sm font-medium text-foreground-secondary transition-colors hover:text-foreground"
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
