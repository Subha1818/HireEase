import Link from "next/link";
import { DRIVER_HREF, HERO, MAID_HREF } from "@/config/hero";
import { PendulumHero } from "@/components/landing/pendulum-hero";

export function Hero() {
  const { tagline, ...pendulumOptions } = HERO;

  return (
    <PendulumHero
      {...pendulumOptions}
      font="var(--font-unbounded)"
      tracking="-0.015em"
      className="hx-hero"
    >
      <span className="hx-tagline">{tagline}</span>
      <div className="hx-hero-actions">
        <Link href={DRIVER_HREF} className="hx-pill">
          Find a driver
        </Link>
        <Link href={MAID_HREF} className="hx-pill">
          Find a maid
        </Link>
      </div>
    </PendulumHero>
  );
}
