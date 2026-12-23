"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

const INTERVAL_MS = 3000;

// One project at a time on every screen size. It moves on by itself every
// 3 seconds, always in the same direction, and holds still while someone
// hovers or touches it. A copy of the first slide sits after the last one;
// when the track reaches it, it jumps back to the real first slide without
// anyone seeing. Visitors who ask for reduced motion only get the dots.
export default function WorkCarousel({
  children,
  labels,
}: {
  children: ReactNode;
  labels: string[];
}) {
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const [active, setActive] = useState(0);
  const slides = Children.toArray(children);
  const count = slides.length;

  function onScroll() {
    const el = track.current;
    if (!el) return;
    const at = Math.round(el.scrollLeft / el.clientWidth);
    setActive(at % count);
    // Reached the copy of the first slide: jump back to the real one.
    if (at >= count && el.scrollLeft >= count * el.clientWidth - 1) {
      el.style.scrollSnapType = "none";
      el.scrollLeft = 0;
      requestAnimationFrame(() => {
        el.style.scrollSnapType = "";
      });
    }
  }

  function go(i: number) {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  }

  useEffect(() => {
    if (count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      const el = track.current;
      if (!el || paused.current || document.hidden) return;
      const now = Math.round(el.scrollLeft / el.clientWidth);
      el.scrollTo({ left: (now + 1) * el.clientWidth, behavior: "smooth" });
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [count]);

  return (
    <div
      aria-roledescription="carousel"
      aria-label="Our work"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onTouchStart={() => (paused.current = true)}
      onTouchEnd={() => (paused.current = false)}
      onTouchCancel={() => (paused.current = false)}
    >
      <div
        ref={track}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}: ${labels[i] ?? ""}`}
            className="flex w-full shrink-0 snap-center items-center"
          >
            <div className="w-full">{slide}</div>
          </div>
        ))}
        {count > 1 && (
          <div aria-hidden="true" className="flex w-full shrink-0 snap-center items-center">
            <div className="w-full">{slides[0]}</div>
          </div>
        )}
      </div>
      <div className="mt-8 flex justify-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show ${labels[i] ?? `project ${i + 1}`}`}
            aria-current={active === i}
            className={`size-3 rounded-full transition-colors ${
              active === i ? "bg-brand-coral" : "bg-brand-paper/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
