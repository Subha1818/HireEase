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
            className="inline-flex items-center gap-2.5 rounded-[12px] border-2 border-ink bg-white px-3 py-1.5 text-sm font-semibold text-ink shadow-[3px_3px_0_0_#1A1A1A] transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#1A1A1A]"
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
    <header className="sticky top-0 z-30 border-b-2 border-ink bg-paper">
      <div className="mx-auto flex h-[70px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          <Link
            href="/"
            className="text-sm font-semibold text-ink underline-offset-4 hover:underline"
          >
            Home
          </Link>
          <Link
            href="/providers"
            className="text-sm font-semibold text-ink underline-offset-4 hover:underline"
          >
            Find Providers
          </Link>
          <Link
            href="/#services"
            className="text-sm font-semibold text-ink underline-offset-4 hover:underline"
          >
            Services
          </Link>
          <Link
            href="/#how-it-works"
            className="text-sm font-semibold text-ink underline-offset-4 hover:underline"
          >
            How it works
          </Link>
        </nav>

        <Suspense fallback={<NavbarActionsFallback />}>
          <NavbarActions />
        </Suspense>
      </div>
    </header>
  );
}
