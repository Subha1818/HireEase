"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Pendulum, PendulumOptions } from "@/lib/pendulum/engine";
import "@/lib/pendulum/pendulum.css";

type Props = PendulumOptions & {
  /** a CSS font-family for the headline, e.g. "var(--font-unbounded)" */
  font?: string;
  /** the headline's letter-spacing, e.g. "-0.015em" */
  tracking?: string;
  className?: string;
  /** whatever sits at the bottom of the hero (a line, a button): the tile always hangs clear of it */
  children?: ReactNode;
};

const text = (q: PendulumOptions["questions"][number]) => (typeof q === "string" ? q : q.text);

/**
 * The swinging hero. Drop it anywhere: it fills its width and is a full screen tall by default
 * (set a height on className to change that). Every prop can change while it runs.
 */
export function PendulumHero({ font, tracking, className, children, ...options }: Props) {
  const ref = useRef<HTMLElement>(null);
  const engine = useRef<Pendulum | null>(null);
  // the words are rendered once (for search engines and the first paint); after that the engine owns them
  const [first] = useState(options);
  const latest = useRef(options);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    let timerId = 0;

    const start = () => {
      import("@/lib/pendulum/engine").then(({ createPendulum }) => {
        if (cancelled || !ref.current) return;
        const p = createPendulum(ref.current, latest.current);
        engine.current = p;
      });
    };

    // Defer heavy WebGL/Three.js shader & PMREM setup until after initial paint
    const ric = (window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    }).requestIdleCallback;

    if (ric) {
      timerId = ric(start, { timeout: 300 });
    } else {
      timerId = window.setTimeout(start, 60);
    }

    return () => {
      cancelled = true;
      const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void })
        .cancelIdleCallback;
      if (ric && cic) {
        cic(timerId);
      } else {
        window.clearTimeout(timerId);
      }
      engine.current?.destroy();
      engine.current = null;
    };
  }, []);

  // pass every change straight to the running engine
  const key = JSON.stringify(options);
  useEffect(() => {
    latest.current = options;
    engine.current?.update(options);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <section
      ref={ref}
      className={`pd pd-upper${first.wipe ? " pd-wipe-on" : ""}${className ? ` ${className}` : ""}`}
      style={{
        "--pd-bg": first.colors.bg,
        "--pd-bg2": first.colors.bg2,
        "--pd-ink": first.colors.ink,
        "--pd-paper": first.colors.paper,
        "--pd-tile": first.colors.tile,
        "--pd-qink": first.colors.bg,
        ...(font ? { "--pd-font": font } : {}),
        ...(tracking ? { "--pd-track": tracking } : {}),
      } as React.CSSProperties}
    >
      <div className="pd-wipe" aria-hidden="true" />
      <div className="pd-glow" aria-hidden="true" />
      {/* the real heading for search engines and screen readers: every question and the answer */}
      <h1 className="pd-sr" data-sr>{`${first.questions.map(text).join(" ")} ${first.answer}`}</h1>
      <div className="pd-lines" aria-hidden="true">
        <p className="pd-line pd-q"><span data-q>{text(first.questions[0] ?? "Need a hand?")}</span></p>
        <p className="pd-line pd-a"><span data-a>{first.answer}</span></p>
      </div>
      <a className="pd-hit" href={first.answerLink || "#"} aria-label={first.answer} />
      <div className="pd-shadow" aria-hidden="true" />
      <svg className="pd-cord" aria-hidden="true"><line /><circle r="3.4" /></svg>
      <canvas className="pd-gl" aria-hidden="true" />
      <span className="pd-grab" aria-hidden="true" />
      {children ? <div className="pd-foot">{children}</div> : null}
    </section>
  );
}
