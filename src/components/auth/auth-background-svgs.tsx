export function AuthBackgroundSvgs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
    >
      {/* Top-left: Driver steering wheel & car silhouette */}
      <svg
        viewBox="0 0 220 180"
        fill="none"
        className="absolute -left-10 top-8 hidden h-44 w-52 opacity-65 md:block lg:left-8 lg:top-14 lg:h-52 lg:w-64"
      >
        <circle
          cx="88"
          cy="86"
          r="52"
          stroke="var(--border-strong)"
          strokeWidth="2.5"
        />
        <circle
          cx="88"
          cy="86"
          r="14"
          stroke="var(--category-driver)"
          strokeWidth="2.5"
        />
        <path
          d="M38 82h36m28 0h36M88 100v38"
          stroke="var(--border-strong)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M148 134h48l-6-18c-2-5-7-8-12-8h-16c-5 0-10 3-12 8l-2 18Z"
          stroke="var(--border-strong)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="158" cy="138" r="5" fill="var(--category-driver)" />
        <circle cx="186" cy="138" r="5" fill="var(--category-driver)" />
      </svg>

      {/* Top-right: Home care house & shield */}
      <svg
        viewBox="0 0 220 180"
        fill="none"
        className="absolute -right-10 top-6 h-36 w-44 opacity-40 md:right-4 md:top-12 md:h-48 md:w-56 md:opacity-65"
      >
        <path
          d="M54 88 112 40l58 48"
          stroke="var(--border-strong)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M70 76v64h84V76"
          stroke="var(--border-strong)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="100"
          y="102"
          width="24"
          height="38"
          rx="4"
          stroke="var(--category-maid)"
          strokeWidth="2.5"
        />
        <circle cx="164" cy="48" r="14" fill="var(--lime)" fillOpacity="0.45" />
        <path
          d="m158 48 4 4 8-8"
          stroke="var(--ink)"
          strokeOpacity="0.45"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Bottom-left: Car key & schedule */}
      <svg
        viewBox="0 0 200 160"
        fill="none"
        className="absolute -left-8 bottom-6 h-32 w-40 opacity-40 md:bottom-12 md:left-6 md:h-44 md:w-52 md:opacity-65"
      >
        <rect
          x="32"
          y="38"
          width="74"
          height="74"
          rx="14"
          stroke="var(--border-strong)"
          strokeWidth="2.5"
        />
        <path
          d="M32 62h74M54 28v18M84 28v18"
          stroke="var(--border-strong)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="144" cy="96" r="18" stroke="var(--category-driver)" strokeWidth="2.5" />
        <path
          d="M158 108 184 134m-10-10-8 8"
          stroke="var(--border-strong)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Bottom-right: Home maid broom & clean sweep */}
      <svg
        viewBox="0 0 220 180"
        fill="none"
        className="absolute -right-8 bottom-8 hidden h-44 w-52 opacity-65 md:block lg:right-8 lg:bottom-12 lg:h-52 lg:w-60"
      >
        <path
          d="M148 28 96 106"
          stroke="var(--border-strong)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="m78 96 32 22-26 36c-2 3-6 4-9 2l-26-18c-3-2-4-6-2-9l31-33Z"
          stroke="var(--category-maid)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M66 132c14 10 26 14 38 14"
          stroke="var(--border-strong)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M140 142h44M150 154h28"
          stroke="var(--border-strong)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
