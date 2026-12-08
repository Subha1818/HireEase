import { Check } from "lucide-react";
import { Logo } from "@/components/layout/logo";

export function DriverSceneSvg({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 160"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle geometric route arc behind */}
      <circle
        cx="210"
        cy="42"
        r="34"
        fill="var(--lime)"
        fillOpacity="0.14"
      />
      {/* Dashboard strip */}
      <path
        d="M24 128 C64 102 128 102 168 128"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="48"
        y="122"
        width="96"
        height="18"
        rx="9"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      {/* Steering wheel */}
      <circle
        cx="96"
        cy="90"
        r="38"
        stroke="#FFFFFF"
        strokeWidth="2.5"
      />
      <circle
        cx="96"
        cy="90"
        r="10"
        fill="var(--lime)"
      />
      <path
        d="M60 86h26m20 0h26M96 100v28"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Geometric hand gripping wheel */}
      <rect
        x="50"
        y="74"
        width="16"
        height="22"
        rx="8"
        fill="var(--lime)"
        stroke="var(--ink)"
        strokeWidth="2"
      />
      {/* Route line & map pin */}
      <path
        d="M158 112 C182 112 184 68 212 68"
        stroke="var(--lime)"
        strokeWidth="2"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <path
        d="M212 30c-9.9 0-18 8.1-18 18 0 13.5 18 30 18 30s18-16.5 18-30c0-9.9-8.1-18-18-18Z"
        fill="var(--lime)"
      />
      <circle cx="212" cy="48" r="6" fill="var(--ink)" />
    </svg>
  );
}

export function MaidHomeSceneSvg({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 160"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="84"
        cy="78"
        r="44"
        fill="var(--lime)"
        fillOpacity="0.12"
      />
      {/* House outline */}
      <path
        d="M42 74 96 32l54 42"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M56 64v70h80V64"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Door */}
      <rect
        x="82"
        y="92"
        width="28"
        height="42"
        rx="4"
        stroke="var(--lime)"
        strokeWidth="2"
      />
      {/* Lime check badge */}
      <circle cx="144" cy="42" r="14" fill="var(--lime)" />
      <path
        d="m138 42 4 4 8-8"
        stroke="var(--ink)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Broom / mop */}
      <path
        d="M196 34v66"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M180 100h32l6 34h-44l6-34Z"
        fill="var(--lime)"
        fillOpacity="0.9"
      />
      {/* Bucket */}
      <path
        d="M224 106h34l-4 28h-26l-4-28Z"
        stroke="#FFFFFF"
        strokeOpacity="0.7"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Small geometric plant */}
      <path
        d="M28 118h18l-2 16H30l-2-16Z"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M37 118v-14m0 6c-6-4-10-2-10 2m10-6c6-4 10-2 10 2"
        stroke="var(--lime)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const TRUST_POINTS = [
  "Verified drivers and maids",
  "Direct contact after acceptance",
  "Reviews from real completed bookings",
] as const;

export function AuthBrandPanel() {
  return (
    <div className="relative hidden flex-col justify-between overflow-hidden rounded-[28px] bg-[var(--dash-ink)] p-8 text-white lg:flex xl:p-10">
      {/* Subtle low-opacity grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 space-y-6">
        <Logo inverted />

        <div className="space-y-3 pt-2">
          <h2 className="font-display text-3xl leading-tight font-extrabold tracking-[-0.03em] text-white">
            Trusted drivers and maids, booked in minutes.
          </h2>
          <p className="text-sm leading-relaxed text-white/75">
            Compare transparent rates, weekly schedules, and verified reviews in
            your city.
          </p>
        </div>

        <ul className="space-y-3 pt-1">
          {TRUST_POINTS.map((point) => (
            <li
              key={point}
              className="flex items-center gap-3 text-sm font-medium text-white/90"
            >
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--dash-lime)] text-[var(--dash-ink)]">
                <Check className="h-3 w-3" strokeWidth={2.75} />
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Layered Driver + Maid/Home geometric scenes */}
      <div className="relative z-10 mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
        <div className="hx-float-subtle">
          <DriverSceneSvg className="h-auto w-full" />
        </div>
        <div className="hx-float-subtle" style={{ animationDelay: "1.5s" }}>
          <MaidHomeSceneSvg className="h-auto w-full" />
        </div>
      </div>
    </div>
  );
}

export function AuthMobileHeader() {
  return (
    <div className="flex items-center justify-between overflow-hidden rounded-[20px] bg-[var(--dash-ink)] px-5 py-4 text-white lg:hidden">
      <div className="space-y-1">
        <Logo inverted />
        <p className="text-xs text-white/75">
          Trusted drivers &amp; maids
        </p>
      </div>
      <div className="w-28 shrink-0">
        <DriverSceneSvg className="h-auto w-full" />
      </div>
    </div>
  );
}
