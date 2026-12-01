"use client";

import { useEffect, useState } from "react";

interface FloatingNavClientProps {
  children: React.ReactNode;
}

export function FloatingNavClient({ children }: FloatingNavClientProps) {
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const next = window.scrollY > 40;
      setCondensed((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header
      className="hx-nav"
      data-state={condensed ? "condensed" : "top"}
    >
      {children}
    </header>
  );
}
