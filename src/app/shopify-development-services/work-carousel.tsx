"use client";

import { Children, useRef, useState, type ReactNode } from "react";

// Stacked on desktop. On phones the slides sit side by side and swipe,
// with dots underneath.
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

  function onScroll() {
    const el = track.current;
    if (!el) return;
    setActive(Math.round(el.scrollLeft / el.clientWidth));
  }

  function go(i: number) {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  }

  return (
    <div aria-roledescription="carousel" aria-label="Our work">
      <div
        ref={track}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] lg:block lg:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${labels[i] ?? ""}`}
            className="w-full shrink-0 snap-center lg:w-auto"
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="mt-8 flex justify-center gap-3 lg:hidden">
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
