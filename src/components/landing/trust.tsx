"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { FadeUp } from "@/components/motion/fade-up";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

const trustPoints = [
  "Providers appear publicly only after an admin approves their profile.",
  "Phone and address stay private until the provider accepts your request.",
  "Ratings come only from completed bookings.",
  "Rates are shown on every profile before you ask.",
];

const STATEMENT =
  "Every profile is checked before it goes live, and personal contact stays locked until both sides agree.";

function RevealWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(1, start + 1.5 / total);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

export function Trust() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "center 0.45"],
  });

  const words = STATEMENT.split(" ");

  return (
    <section className="border-b border-border bg-canvas">
      <div
        ref={containerRef}
        className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-5">
            <FadeUp>
              <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Built so you know who is coming home
              </h2>
            </FadeUp>

            <p className="text-lg font-semibold leading-snug text-foreground">
              {prefersReduced
                ? STATEMENT
                : words.map((word, idx) => (
                    <RevealWord
                      key={`${word}-${idx}`}
                      word={word}
                      index={idx}
                      total={words.length}
                      progress={scrollYProgress}
                    />
                  ))}
            </p>
          </div>

          <Stagger className="divide-y divide-border border-y border-border lg:col-span-7">
            {trustPoints.map((point, index) => (
              <StaggerItem key={point} index={index}>
                <div className="flex items-baseline gap-5 py-5">
                  <span className="font-display text-sm font-bold text-lime-text">
                    0{index + 1}
                  </span>
                  <p className="text-base font-medium leading-relaxed text-foreground">
                    {point}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
