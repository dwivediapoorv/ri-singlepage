"use client";

import { Children, useRef, useState, type ReactNode } from "react";

// One project at a time on every screen size. Swipe on a phone, or use the
// arrows and dots underneath.
export default function WorkCarousel({
  children,
  labels,
}: {
  children: ReactNode;
  labels: string[];
}) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const slides = Children.toArray(children);
  const last = slides.length - 1;

  function onScroll() {
    const el = track.current;
    if (!el) return;
    setActive(Math.round(el.scrollLeft / el.clientWidth));
  }

  function go(i: number) {
    const el = track.current;
    if (!el) return;
    const next = Math.min(Math.max(i, 0), last);
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  }

  const arrow =
    "grid size-12 place-items-center rounded-full bg-brand-coral text-brand-ink transition-opacity disabled:opacity-30";

  return (
    <div aria-roledescription="carousel" aria-label="Our work">
      <div
        ref={track}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${labels[i] ?? ""}`}
            className="flex w-full shrink-0 snap-center items-center"
          >
            <div className="w-full">{slide}</div>
          </div>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => go(active - 1)}
          disabled={active === 0}
          aria-label="Previous project"
          className={arrow}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <div className="flex gap-3">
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
        <button
          type="button"
          onClick={() => go(active + 1)}
          disabled={active === last}
          aria-label="Next project"
          className={arrow}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
