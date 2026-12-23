import { TECH } from "./tech";

export default function AboutUs() {
  return (
    <main>
      <section className="mx-auto grid min-h-svh max-w-6xl content-center gap-12 px-6 py-20 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <p className="max-w-xs text-lg text-brand-muted lg:pt-24">
          A team that works across stores, websites and apps, with the tools each job needs.
        </p>
        <div>
          <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Our Tech Stack
          </h1>
          <ul className="mt-12 grid border-b border-brand-soft sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-10">
            {TECH.map((t) => (
              <li
                key={t.name}
                className="flex items-center gap-4 border-t border-brand-soft py-6"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-stone">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="size-6 fill-brand-ink"
                  >
                    <path d={t.path} />
                  </svg>
                </span>
                <span className="text-lg font-medium">{t.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
