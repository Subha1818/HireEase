"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface CoverRevealProps {
  hero: ReactNode;
  children: ReactNode;
}

export function CoverReveal({ hero, children }: CoverRevealProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [heroCovered, setHeroCovered] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sentinelRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      // Cover hero only once the sheet is >=2px above the viewport top,
      // and uncover before the sheet edge reaches 0px so there is never a gap/flash.
      setHeroCovered((prev) => {
        if (!prev && top <= -2) return true;
        if (prev && top > -2) return false;
        return prev;
      });
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    const io = new IntersectionObserver(onScrollOrResize, {
      threshold: [0, 1],
    });
    if (sentinelRef.current) {
      io.observe(sentinelRef.current);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      io.disconnect();
    };
  }, []);

  return (
    <div className="relative">
      <div
        className="sticky top-0 z-0 h-[100svh] min-h-[560px] w-full overflow-hidden"
        style={
          heroCovered ? { transform: "translateY(-100%)" } : undefined
        }
        aria-hidden={heroCovered || undefined}
      >
        {hero}
      </div>

      <div className="relative z-10">
        <div
          ref={sentinelRef}
          className="pointer-events-none absolute top-0 left-0 h-px w-full"
          aria-hidden="true"
        />
        {children}
      </div>
    </div>
  );
}
