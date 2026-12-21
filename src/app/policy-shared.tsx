import type { ReactNode } from "react";

export function PolicyPage({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <main className="mx-auto max-w-3xl px-6 py-20 lg:py-28">
        <p className="text-base font-semibold uppercase tracking-wide text-brand-muted">
          Last updated {updated}
        </p>
        <h1 className="mt-4 text-balance text-[40px] font-bold leading-[1.05] tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-6 text-[17px] sm:text-lg text-brand-muted">{intro}</p>
        <div className="mt-12 space-y-10">{children}</div>
      </main>
      <footer className="px-6 py-10 text-center text-base text-brand-muted">
        © 2026 rare Input · Noida
      </footer>
    </>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-brand-ink/20 pt-8">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <div className="mt-4 space-y-4 text-[17px] sm:text-lg text-brand-muted">{children}</div>
    </section>
  );
}
