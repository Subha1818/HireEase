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
  Unlock,
} from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { FadeUp } from "@/components/motion/fade-up";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01",
    title: "Search and filter",
    description:
      "Find people by city, rate, languages, availability, and rating.",
  },
  {
    number: "02",
    title: "Send a request",
    description:
      "Choose dates, shift, and address. The provider sees only your area at first.",
  },
  {
    number: "03",
    title: "Connect after they accept",
    description:
      "Phone numbers and full address are shared only once the provider accepts. After the work, mark it completed and leave a review.",
  },
] as const;

function SearchVignette({
  progress,
  staticMode = false,
}: {
  progress: MotionValue<number>;
  staticMode?: boolean;
}) {
  const row1Opacity = useTransform(progress, [0.02, 0.14], [0, 1]);
  const row1Y = useTransform(progress, [0.02, 0.14], [12, 0]);
  const row2Opacity = useTransform(progress, [0.12, 0.24], [0, 1]);
  const row2Y = useTransform(progress, [0.12, 0.24], [12, 0]);

  return (
    <div className="w-full max-w-md rounded-[20px] border border-border bg-card p-5">
      <div className="flex items-center gap-2 rounded-full border border-border bg-inset px-3.5 py-2 text-xs font-medium text-muted-foreground">
        <Search className="h-3.5 w-3.5 text-ink" strokeWidth={2} />
        <span>Search drivers &amp; maids…</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="rounded-full bg-lime px-3 py-1 text-[11px] font-semibold text-ink">
          City: Bengaluru
        </span>
        <span className="rounded-full border border-border bg-inset px-3 py-1 text-[11px] font-semibold text-ink">
          Rate: ≤ ₹18k/mo
        </span>
        <span className="rounded-full border border-border bg-inset px-3 py-1 text-[11px] font-semibold text-ink">
          Language: Hindi
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        <motion.div
          style={
            staticMode
              ? undefined
              : { opacity: row1Opacity, y: row1Y }
          }
          className="flex items-center justify-between rounded-2xl border border-border bg-background p-3"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700">
              <Car className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-xs font-bold text-ink">R. Sharma</p>
              <p className="text-[11px] font-medium text-muted-foreground">
                Driver · Indiranagar
              </p>
            </div>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
            ₹18,000/mo
          </span>
        </motion.div>

        <motion.div
          style={
            staticMode
              ? undefined
              : { opacity: row2Opacity, y: row2Y }
          }
          className="flex items-center justify-between rounded-2xl border border-border bg-background p-3"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-tan-100 text-tan-700">
              <Home className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-xs font-bold text-ink">M. Devi</p>
              <p className="text-[11px] font-medium text-muted-foreground">
                Maid · Koramangala
              </p>
            </div>
          </div>
          <span className="rounded-full bg-tan-100 px-2.5 py-0.5 text-[11px] font-semibold text-tan-700">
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
  const f1Opacity = useTransform(progress, [0.32, 0.42], [0.25, 1]);
  const f2Opacity = useTransform(progress, [0.4, 0.5], [0.25, 1]);
  const f3Opacity = useTransform(progress, [0.48, 0.58], [0.25, 1]);
  const btnScale = useTransform(progress, [0.56, 0.61, 0.66], [1, 0.95, 1]);

  return (
    <div className="w-full max-w-md rounded-[20px] border border-border bg-card p-5">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Hire request
        </span>
        <span className="rounded-full bg-inset px-2.5 py-0.5 text-[11px] font-semibold text-ink">
          Ongoing
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        <motion.div
          style={staticMode ? undefined : { opacity: f1Opacity }}
          className="flex items-center justify-between rounded-xl border border-border bg-inset px-3 py-2 text-xs"
        >
          <span className="flex items-center gap-2 font-medium text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 text-ink" strokeWidth={1.75} />
            <span>Start date</span>
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-ink">
            <span>Mon, 12 May</span>
            <Check className="h-3.5 w-3.5 text-lime-text" strokeWidth={2.5} />
          </span>
        </motion.div>

        <motion.div
          style={staticMode ? undefined : { opacity: f2Opacity }}
          className="flex items-center justify-between rounded-xl border border-border bg-inset px-3 py-2 text-xs"
        >
          <span className="flex items-center gap-2 font-medium text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-ink" strokeWidth={1.75} />
            <span>Shift</span>
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-ink">
            <span>08:00 – 19:00</span>
            <Check className="h-3.5 w-3.5 text-lime-text" strokeWidth={2.5} />
          </span>
        </motion.div>

        <motion.div
          style={staticMode ? undefined : { opacity: f3Opacity }}
          className="flex items-center justify-between rounded-xl border border-border bg-inset px-3 py-2 text-xs"
        >
          <span className="flex items-center gap-2 font-medium text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 text-ink" strokeWidth={1.75} />
            <span>Area</span>
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-ink">
            <span>Indiranagar (full hidden)</span>
            <Check className="h-3.5 w-3.5 text-lime-text" strokeWidth={2.5} />
          </span>
        </motion.div>
      </div>

      <motion.div
        style={staticMode ? undefined : { scale: btnScale }}
        className="mt-4 flex items-center justify-center gap-2 rounded-full bg-lime px-4 py-2.5 text-xs font-semibold text-ink"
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
  const pendingOpacity = useTransform(progress, [0.72, 0.82], [1, 0]);
  const acceptedOpacity = useTransform(progress, [0.76, 0.86], [0, 1]);

  return (
    <div className="w-full max-w-md rounded-[20px] border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-ink">R. Sharma</p>
          <p className="text-xs font-medium text-muted-foreground">
            Personal Driver · Indiranagar
          </p>
        </div>

        <div className="relative h-6 w-24">
          {!staticMode && (
            <motion.span
              style={{ opacity: pendingOpacity }}
              className="absolute inset-0 inline-flex items-center justify-center rounded-full bg-tan-100 px-2.5 py-0.5 text-[11px] font-semibold text-tan-700"
            >
              Pending
            </motion.span>
          )}
          <motion.span
            style={staticMode ? undefined : { opacity: acceptedOpacity }}
            className="absolute inset-0 inline-flex items-center justify-center rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-semibold text-ink"
          >
            Accepted
          </motion.span>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-border bg-inset p-3.5">
        <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 text-ink" strokeWidth={1.75} />
            <span>Direct phone</span>
          </span>

          <div className="relative h-4 w-16">
            {!staticMode && (
              <motion.span
                style={{ opacity: pendingOpacity }}
                className="absolute right-0 inline-flex items-center gap-1 text-[11px] font-semibold text-tan-700"
              >
                <Lock className="h-3 w-3" strokeWidth={2} />
                <span>Locked</span>
              </motion.span>
            )}
            <motion.span
              style={staticMode ? undefined : { opacity: acceptedOpacity }}
              className="absolute right-0 inline-flex items-center gap-1 text-[11px] font-semibold text-lime-text"
            >
              <Unlock className="h-3 w-3" strokeWidth={2} />
              <span>Unlocked</span>
            </motion.span>
          </div>
        </div>

        <div className="relative mt-2 h-6">
          {!staticMode && (
            <motion.p
              style={{ opacity: pendingOpacity }}
              className="absolute inset-0 font-display text-base font-bold tracking-wider text-muted-foreground"
            >
              +91 ••••• •••89
            </motion.p>
          )}
          <motion.p
            style={staticMode ? undefined : { opacity: acceptedOpacity }}
            className="absolute inset-0 font-display text-base font-bold tracking-wide text-ink"
          >
            +91 98765 43210
          </motion.p>
        </div>
      </div>
    </div>
  );
}

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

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

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });

  const trackX = useTransform(smoothProgress, [0, 1], ["0%", "-66.6667%"]);
  const canvasOverlayOpacity = useTransform(
    smoothProgress,
    [0.15, 0.45, 0.75],
    [0, 1, 0]
  );
  const limeOverlayOpacity = useTransform(
    smoothProgress,
    [0.55, 0.9],
    [0, 1]
  );
  const scrollHintOpacity = useTransform(
    smoothProgress,
    [0, 0.1],
    [1, 0]
  );

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const next = latest < 0.34 ? 0 : latest < 0.68 ? 1 : 2;
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const useHorizontal = isDesktop && !prefersReduced;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className={cn(
        "relative border-b border-border bg-canvas",
        useHorizontal && "lg:h-[300vh] lg:bg-background"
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
            {steps.map((step, idx) => (
              <FadeUp key={step.number} delay={idx * 0.08}>
                <div className="grid grid-cols-1 gap-6 rounded-[24px] border border-border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                  <div className="space-y-3 lg:col-span-6">
                    <span className="font-display text-4xl font-extrabold text-lime-text sm:text-5xl">
                      {step.number}
                    </span>
                    <h3 className="text-xl font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-sm font-medium leading-relaxed text-muted-foreground sm:text-base">
                      {step.description}
                    </p>
                  </div>
                  <div className="flex justify-start lg:col-span-6 lg:justify-end">
                    {idx === 0 && (
                      <SearchVignette progress={smoothProgress} staticMode />
                    )}
                    {idx === 1 && (
                      <RequestVignette progress={smoothProgress} staticMode />
                    )}
                    {idx === 2 && (
                      <ConnectVignette progress={smoothProgress} staticMode />
                    )}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop pinned horizontal story */}
      {useHorizontal && (
        <div className="sticky top-0 hidden h-[100svh] flex-col justify-between overflow-hidden lg:flex">
          {/* Opacity-only background tint layers */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: canvasOverlayOpacity }}
            className="pointer-events-none absolute inset-0 bg-canvas"
          />
          <motion.div
            aria-hidden="true"
            style={{ opacity: limeOverlayOpacity }}
            className="pointer-events-none absolute inset-0 bg-lime/15"
          />

          {/* Top section label */}
          <div className="relative z-10 mx-auto w-full max-w-6xl px-8 pt-24">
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
                className="text-xs font-semibold uppercase tracking-widest text-muted-foreground"
              >
                Scroll →
              </motion.span>
            </div>
          </div>

          {/* Horizontal 3-panel track */}
          <div className="relative z-10 flex-1 overflow-hidden">
            <motion.div
              style={{ x: trackX }}
              className="flex h-full w-[300%] items-center"
            >
              {steps.map((step, idx) => (
                <div
                  key={step.number}
                  className="mx-auto flex h-full w-1/3 shrink-0 items-center px-8"
                >
                  <div className="mx-auto grid w-full max-w-6xl grid-cols-12 items-center gap-12">
                    <div className="col-span-6 space-y-4">
                      <span className="block font-display text-7xl font-extrabold leading-none text-lime-text">
                        {step.number}
                      </span>
                      <h3 className="font-display text-3xl font-extrabold text-foreground">
                        {step.title}
                      </h3>
                      <p className="max-w-lg text-base font-medium leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>

                    <div className="col-span-6 flex justify-end">
                      {idx === 0 && (
                        <SearchVignette progress={smoothProgress} />
                      )}
                      {idx === 1 && (
                        <RequestVignette progress={smoothProgress} />
                      )}
                      {idx === 2 && (
                        <ConnectVignette progress={smoothProgress} />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Bottom 3-segment progress indicator */}
          <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-8 pb-10">
            <div className="flex items-center gap-2">
              {steps.map((step, idx) => (
                <div
                  key={step.number}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-200",
                    activeIndex === idx
                      ? "w-12 bg-ink"
                      : "w-6 bg-border"
                  )}
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-muted-foreground">
              0{activeIndex + 1} / 03
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
