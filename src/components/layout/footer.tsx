import Link from "next/link";
import { Logo } from "@/components/layout/logo";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <Logo inverted />
          <p className="text-sm text-white/75">
            Drivers and domestic help across Indian cities.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:items-end">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm font-medium text-white"
          >
            <Link href="/providers" className="transition-colors hover:text-lime">
              Find Providers
            </Link>
            <Link href="/#services" className="transition-colors hover:text-lime">
              Services
            </Link>
            <Link
              href="/#how-it-works"
              className="transition-colors hover:text-lime"
            >
              How it works
            </Link>
            <Link href="/login" className="transition-colors hover:text-lime">
              Sign in
            </Link>
          </nav>
          <p className="text-xs text-white/60">© HireEase</p>
        </div>
      </div>
    </footer>
  );
}
