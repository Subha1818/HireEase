"use client";

import { useEffect, useRef, useState } from "react";
import {
  Calendar,
  Car,
  Check,
  Clock,
  Home,
  Lock,
  MapPin,
  Phone,
  Search,
  Send,
  Star,
  Unlock,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { FadeUp } from "@/components/motion/fade-up";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01",
    tag: "Discover",
    title: "Search and filter",
    description:
      "Find people by city, rate, languages, availability, and rating.",
    points: [
      "Filter by city, locality, and shift hours",
      "Compare transparent monthly, daily, or hourly rates",
    ],
  },
  {
    number: "02",
    tag: "Book",
    title: "Send a request",
    description:
      "Choose dates, shift, and address. The provider sees only your area at first.",
    points: [
      "Pick one-time or ongoing weekly schedules",
      "Your exact street address stays hidden until accepted",
    ],
  },
  {
    number: "03",
    tag: "Connect",
    title: "Connect after they accept",
    description:
      "Phone numbers and full address are shared only once the provider accepts. After the work, mark it completed and leave a review.",
    points: [
      "Direct phone & full address unlock on acceptance",
      "Verified reviews from completed bookings only",
    ],
  },
] as const;

function SearchVignette({
  progress,
  staticMode = false,
}: {
  progress: MotionValue<number>;
  staticMode?: boolean;
}) {
  const row1Opacity = useTransform(progress, [0.0, 0.12], [0.75, 1]);
  const row1Y = useTransform(progress, [0.0, 0.12], [6, 0]);
  const row2Opacity = useTransform(progress, [0.08, 0.22], [0.75, 1]);
  const row2Y = useTransform(progress, [0.08, 0.22], [8, 0]);

  return (
    <div className="w-full max-w-lg rounded-[24px] border border-border bg-inset p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-xs font-medium text-muted-foreground">
        <span className="flex items-center gap-2">
          <Search className="h-4 w-4 text-ink" strokeWidth={2} />
          <span className="text-ink">Bengaluru · Drivers &amp; Maids</span>
        </span>
        <span className="rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-bold text-ink">
          12 nearby
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-semibold text-white">
          City: Bengaluru
        </span>
        <span className="rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold text-ink">
          Rate: ≤ ₹18k/mo
        </span>
        <span className="rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold text-ink">
          Hindi · English
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        <motion.div
          style={staticMode ? undefined : { opacity: row1Opacity, y: row1Y }}
          className="flex items-center justify-between gap-2 rounded-2xl border border-border bg-card p-3.5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-inset text-ink">
              <Car className="h-4 w-4 text-category-driver" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="truncate text-sm font-bold text-ink">R. Sharma</p>
                <span className="inline-flex shrink-0 items-center gap-0.5 text-[11px] font-bold text-ink">
                  <Star className="h-3 w-3 fill-lime text-ink" strokeWidth={1.5} />
                  4.9
                </span>
              </div>
              <p className="truncate text-xs font-medium text-muted-foreground">
                Driver · Indiranagar · 8 yrs
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-border bg-inset px-3 py-1 text-xs font-semibold text-ink">
            ₹18,000/mo
          </span>
        </motion.div>

        <motion.div
          style={staticMode ? undefined : { opacity: row2Opacity, y: row2Y }}
          className="flex items-center justify-between gap-2 rounded-2xl border border-border bg-card p-3.5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-inset text-ink">
              <Home className="h-4 w-4 text-category-maid" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="truncate text-sm font-bold text-ink">M. Devi</p>
                <span className="inline-flex shrink-0 items-center gap-0.5 text-[11px] font-bold text-ink">
                  <Star className="h-3 w-3 fill-lime text-ink" strokeWidth={1.5} />
                  4.8
                </span>
              </div>
              <p className="truncate text-xs font-medium text-muted-foreground">
                Maid · Koramangala · 6 yrs
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-border bg-inset px-3 py-1 text-xs font-semibold text-ink">
            ₹12,000/mo
          </span>
        </motion.div>
      </div>
    </div>
  );
}

function RequestVignette({
  progress,
  staticMode = false,
}: {
  progress: MotionValue<number>;
  staticMode?: boolean;
}) {
  const f1Opacity = useTransform(progress, [0.3, 0.4], [0.75, 1]);
  const f2Opacity = useTransform(progress, [0.38, 0.48], [0.75, 1]);
  const f3Opacity = useTransform(progress, [0.46, 0.56], [0.75, 1]);
  const btnScale = useTransform(progress, [0.54, 0.59, 0.64], [1, 0.96, 1]);

  return (
    <div className="w-full max-w-lg rounded-[24px] border border-border bg-inset p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-border pb-3.5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Hire request
          </span>
          <p className="text-sm font-bold text-ink">To R. Sharma · Driver</p>
        </div>
        <span className="rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink">
          Ongoing
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        <motion.div
          style={staticMode ? undefined : { opacity: f1Opacity }}
          className="flex items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs"
        >
          <span className="flex items-center gap-2 font-medium text-muted-foreground">
            <Calendar className="h-4 w-4 text-ink" strokeWidth={1.75} />
            <span>Start date</span>
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-ink">
            <span>Mon, 12 May</span>
            <Check className="h-3.5 w-3.5 text-lime-text" strokeWidth={2.5} />
          </span>
        </motion.div>

        <motion.div
          style={staticMode ? undefined : { opacity: f2Opacity }}
          className="flex items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs"
        >
          <span className="flex items-center gap-2 font-medium text-muted-foreground">
            <Clock className="h-4 w-4 text-ink" strokeWidth={1.75} />
            <span>Weekly shift</span>
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-ink">
            <span>Mon–Sat · 08:00 – 19:00</span>
            <Check className="h-3.5 w-3.5 text-lime-text" strokeWidth={2.5} />
          </span>
        </motion.div>

        <motion.div
          style={staticMode ? undefined : { opacity: f3Opacity }}
          className="flex items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs"
        >
          <span className="flex items-center gap-2 font-medium text-muted-foreground">
            <MapPin className="h-4 w-4 text-ink" strokeWidth={1.75} />
            <span>Locality</span>
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-ink">
            <span>Indiranagar (full hidden)</span>
            <Check className="h-3.5 w-3.5 text-lime-text" strokeWidth={2.5} />
          </span>
        </motion.div>
      </div>

      <motion.div
        style={staticMode ? undefined : { scale: btnScale }}
        className="mt-4 flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-xs font-semibold text-lime"
      >
        <Send className="h-3.5 w-3.5" strokeWidth={2} />
        <span>Send hire request</span>
      </motion.div>
    </div>
  );
}

function ConnectVignette({
  progress,
  staticMode = false,
}: {
  progress: MotionValue<number>;
  staticMode?: boolean;
}) {
  const pendingOpacity = useTransform(progress, [0.7, 0.82], [1, 0]);
  const acceptedOpacity = useTransform(progress, [0.74, 0.86], [0, 1]);

  return (
    <div className="w-full max-w-lg rounded-[24px] border border-white/15 bg-white/5 p-5 text-white sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-base font-bold text-white">R. Sharma</p>
          <p className="text-xs font-medium text-white/70">
            Personal Driver · Indiranagar
          </p>
        </div>

        <div className="relative h-7 w-24">
          {!staticMode && (
            <motion.span
              style={{ opacity: pendingOpacity }}
              className="absolute inset-0 inline-flex items-center justify-center rounded-full bg-tan-100 px-3 py-1 text-xs font-semibold text-tan-700"
            >
              Pending
            </motion.span>
          )}
          <motion.span
            style={staticMode ? undefined : { opacity: acceptedOpacity }}
            className="absolute inset-0 inline-flex items-center justify-center rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink"
          >
            Accepted
          </motion.span>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-white/15 bg-white/10 p-4">
        <div className="flex items-center justify-between text-xs font-medium text-white/75">
          <span className="flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 text-lime" strokeWidth={1.75} />
            <span>Direct phone</span>
          </span>

          <div className="relative h-4 w-20">
            {!staticMode && (
              <motion.span
                style={{ opacity: pendingOpacity }}
                className="absolute right-0 inline-flex items-center gap-1 text-[11px] font-semibold text-tan-200"
              >
                <Lock className="h-3 w-3" strokeWidth={2} />
                <span>Locked</span>
              </motion.span>
            )}
            <motion.span
              style={staticMode ? undefined : { opacity: acceptedOpacity }}
              className="absolute right-0 inline-flex items-center gap-1 text-[11px] font-semibold text-lime"
            >
              <Unlock className="h-3 w-3" strokeWidth={2} />
              <span>Unlocked</span>
            </motion.span>
          </div>
        </div>

        <div className="relative mt-2.5 h-7">
          {!staticMode && (
            <motion.p
              style={{ opacity: pendingOpacity }}
              className="absolute inset-0 font-display text-lg font-bold tracking-wider text-white/75"
            >
              +91 ••••• •••89
            </motion.p>
          )}
          <motion.p
            style={staticMode ? undefined : { opacity: acceptedOpacity }}
            className="absolute inset-0 font-display text-lg font-bold tracking-wide text-white"
          >
            +91 98765 43210
          </motion.p>
        </div>
      </div>

      <p className="mt-3 text-xs font-medium text-white/70">
        Full service address is also shared with the provider once accepted.
      </p>
    </div>
  );
}

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const trackX = useTransform(scrollYProgress, [0, 1], ["0%", "-66.6667%"]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const limeOverlayOpacity = useTransform(
    scrollYProgress,
    [0.55, 0.95],
    [0, 1]
  );

  // GPU-only progress bar segment opacities (zero React re-renders on scroll)
  const seg1Opacity = useTransform(scrollYProgress, [0, 0.3, 0.38], [1, 1, 0.25]);
  const seg2Opacity = useTransform(
    scrollYProgress,
    [0.25, 0.35, 0.65, 0.72],
    [0.25, 1, 1, 0.25]
  );
  const seg3Opacity = useTransform(scrollYProgress, [0.62, 0.72, 1], [0.25, 1, 1]);

  const useHorizontal = isDesktop && !prefersReduced;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className={cn(
        "relative border-b border-border bg-canvas",
        useHorizontal && "lg:h-[200vh]"
      )}
    >
      {/* Mobile & reduced-motion vertical layout */}
      <div className={cn(useHorizontal ? "lg:hidden" : "block")}>
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <FadeUp>
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                How it works
              </h2>
              <p className="text-base font-medium text-muted-foreground">
                From finding someone nearby to completing your first booking.
              </p>
            </div>
          </FadeUp>

          <div className="mt-10 flex flex-col gap-6">
            {steps.map((step, idx) => {
              const isDark = idx === 2;
              return (
                <FadeUp key={step.number} delay={idx * 0.08}>
                  <div
                    className={cn(
                      "grid grid-cols-1 gap-6 rounded-[28px] border p-6 sm:p-8 lg:grid-cols-12 lg:items-center",
                      isDark
                        ? "border-ink bg-ink text-white"
                        : "border-border bg-card text-foreground"
                    )}
                  >
                    <div className="space-y-3 lg:col-span-6">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "font-display text-4xl font-extrabold sm:text-5xl",
                            isDark ? "text-lime" : "text-lime-text"
                          )}
                        >
                          {step.number}
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-3 py-1 text-xs font-semibold",
                            isDark
                              ? "bg-white/10 text-lime"
                              : "bg-inset text-muted-foreground"
                          )}
                        >
                          {step.tag}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold">{step.title}</h3>
                      <p
                        className={cn(
                          "text-sm font-medium leading-relaxed sm:text-base",
                          isDark ? "text-white/80" : "text-muted-foreground"
                        )}
                      >
                        {step.description}
                      </p>
                    </div>
                    <div className="flex justify-start lg:col-span-6 lg:justify-end">
                      {idx === 0 && (
                        <SearchVignette progress={scrollYProgress} staticMode />
                      )}
                      {idx === 1 && (
                        <RequestVignette progress={scrollYProgress} staticMode />
                      )}
                      {idx === 2 && (
                        <ConnectVignette progress={scrollYProgress} staticMode />
                      )}
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop pinned horizontal story */}
      {useHorizontal && (
        <div className="sticky top-0 hidden h-[100svh] flex-col justify-center overflow-hidden bg-canvas lg:flex">
          {/* Subtle opacity-only lime tint layer toward final step */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: limeOverlayOpacity }}
            className="pointer-events-none absolute inset-0 bg-lime/10"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-7 px-8 pt-12">
            {/* Header aligned with max-w-6xl */}
            <div className="flex items-end justify-between">
              <div className="space-y-1">
                <h2 className="font-display text-3xl font-extrabold text-foreground">
                  How it works
                </h2>
                <p className="text-sm font-medium text-muted-foreground">
                  From finding someone nearby to completing your first booking.
                </p>
              </div>

              <motion.span
                style={{ opacity: scrollHintOpacity }}
                className="rounded-full border border-border bg-card px-3.5 py-1 text-xs font-semibold text-muted-foreground"
              >
                Scroll to step through →
              </motion.span>
            </div>

            {/* Horizontal 3-panel track clipped cleanly to stage */}
            <div className="overflow-hidden rounded-[28px]">
              <motion.div
                style={{ x: trackX }}
                className="flex w-[300%] items-stretch"
              >
                {steps.map((step, idx) => {
                  const isDark = idx === 2;
                  return (
                    <div key={step.number} className="w-1/3 shrink-0">
                      <div
                        className={cn(
                          "grid h-full min-h-[420px] grid-cols-12 items-center gap-10 rounded-[28px] border p-10",
                          isDark
                            ? "border-ink bg-ink text-white"
                            : "border-border bg-card text-foreground"
                        )}
                      >
                        <div className="col-span-6 space-y-5">
                          <div className="flex items-center gap-3">
                            <span
                              className={cn(
                                "font-display text-6xl font-extrabold leading-none",
                                isDark ? "text-lime" : "text-lime-text"
                              )}
                            >
                              {step.number}
                            </span>
                            <span
                              className={cn(
                                "rounded-full px-3 py-1 text-xs font-semibold",
                                isDark
                                  ? "bg-white/10 text-lime"
                                  : "bg-inset text-muted-foreground"
                              )}
                            >
                              {step.tag}
                            </span>
                          </div>

                          <div className="space-y-2">
                            <h3 className="font-display text-3xl font-extrabold">
                              {step.title}
                            </h3>
                            <p
                              className={cn(
                                "max-w-lg text-base font-medium leading-relaxed",
                                isDark ? "text-white/80" : "text-muted-foreground"
                              )}
                            >
                              {step.description}
                            </p>
                          </div>

                          <ul className="space-y-2 pt-1">
                            {step.points.map((pt) => (
                              <li
                                key={pt}
                                className={cn(
                                  "flex items-center gap-2.5 text-sm font-medium",
                                  isDark ? "text-white/90" : "text-foreground"
                                )}
                              >
                                <Check
                                  className={cn(
                                    "h-4 w-4 shrink-0",
                                    isDark ? "text-lime" : "text-lime-text"
                                  )}
                                  strokeWidth={2.25}
                                />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="col-span-6 flex justify-end">
                          {idx === 0 && (
                            <SearchVignette progress={scrollYProgress} />
                          )}
                          {idx === 1 && (
                            <RequestVignette progress={scrollYProgress} />
                          )}
                          {idx === 2 && (
                            <ConnectVignette progress={scrollYProgress} />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </div>

            {/* Bottom 3-segment progress indicator */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <motion.div
                  style={{ opacity: seg1Opacity }}
                  className="h-1.5 w-10 rounded-full bg-ink"
                />
                <motion.div
                  style={{ opacity: seg2Opacity }}
                  className="h-1.5 w-10 rounded-full bg-ink"
                />
                <motion.div
                  style={{ opacity: seg3Opacity }}
                  className="h-1.5 w-10 rounded-full bg-ink"
                />
              </div>
              <span className="text-xs font-semibold text-muted-foreground">
                3 simple steps
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
