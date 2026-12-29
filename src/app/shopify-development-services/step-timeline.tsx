"use client";

import { useState } from "react";

type Step = { title: string; text: string };

export default function StepTimeline({
  steps,
  tone = "dark",
  id = "step",
}: {
  steps: Step[];
  tone?: "dark" | "light" | "paper";
  id?: string;
}) {
  const [active, setActive] = useState(0);
  const light = tone !== "dark";
  const bg = tone === "light" ? "bg-brand-stone" : tone === "paper" ? "bg-brand-paper" : "bg-brand-ink";
  const line = light ? "bg-brand-ink/25" : "bg-brand-paper/25";
  const ring = light ? "border-brand-ink/30" : "border-brand-paper/30";
  const tick = light ? "text-brand-ink" : "text-brand-ink";
  const idle = light ? "text-brand-muted" : "text-brand-soft";
  const strong = light ? "text-brand-ink" : "text-brand-paper";

  return (
    <div className="mt-14">
      <ol className="flex">
        {steps.map((s, i) => {
          const done = i < active;
          const current = i === active;
          return (
            <li key={s.title} className="relative flex-1">
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute left-1/2 top-6 h-0.5 w-full -translate-y-1/2 transition-colors duration-300 ${
                    done ? "bg-brand-coral" : line
                  }`}
                />
              )}
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-controls={`${id}-${i}`}
                aria-current={current ? "step" : undefined}
                className="relative z-10 flex w-full cursor-pointer flex-col items-center px-1 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-coral"
              >
                <span
                  className={`flex size-12 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                    done
                      ? "border-brand-coral bg-brand-coral"
                      : current
                        ? `border-brand-coral ${bg}`
                        : `${ring} ${bg}`
                  }`}
                >
                  {done ? (
                    <svg viewBox="0 0 24 24" className={`size-6 ${tick}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  ) : current ? (
                    <span className="size-4 rounded-full bg-brand-coral" />
                  ) : (
                    <span className={`text-base font-semibold ${idle}`}>{i + 1}</span>
                  )}
                </span>
                <span
                  className={`mt-4 text-base font-semibold sm:text-lg ${
                    current ? strong : idle
                  }`}
                >
                  {s.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mx-auto mt-12 max-w-2xl text-center">
        {steps.map((s, i) => (
          <p
            key={s.title}
            id={`${id}-${i}`}
            hidden={i !== active}
            className={`text-lg sm:text-xl ${idle}`}
          >
            {s.text}
          </p>
        ))}
      </div>
    </div>
  );
}
