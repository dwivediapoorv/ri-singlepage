"use client";

import { useState } from "react";

type Step = { title: string; text: string };

export default function MigrationTimeline({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);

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
                    done ? "bg-brand-coral" : "bg-brand-paper/25"
                  }`}
                />
              )}
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-controls={`migration-step-${i}`}
                aria-current={current ? "step" : undefined}
                className="relative z-10 flex w-full cursor-pointer flex-col items-center px-1 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-coral"
              >
                <span
                  className={`flex size-12 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                    done
                      ? "border-brand-coral bg-brand-coral"
                      : current
                        ? "border-brand-coral bg-brand-ink"
                        : "border-brand-paper/30 bg-brand-ink"
                  }`}
                >
                  {done ? (
                    <svg viewBox="0 0 24 24" className="size-6 text-brand-ink" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  ) : current ? (
                    <span className="size-4 rounded-full bg-brand-coral" />
                  ) : (
                    <span className="text-base font-semibold text-brand-soft">{i + 1}</span>
                  )}
                </span>
                <span
                  className={`mt-4 text-base font-semibold sm:text-lg ${
                    current ? "text-brand-paper" : "text-brand-soft"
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
            id={`migration-step-${i}`}
            hidden={i !== active}
            className="text-lg text-brand-soft sm:text-xl"
          >
            {s.text}
          </p>
        ))}
      </div>
    </div>
  );
}
