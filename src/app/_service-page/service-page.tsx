import ShopifyForm from "../shopify-development-services/shopify-form";
import StepTimeline from "../shopify-development-services/step-timeline";

export type Item = { title: string; text: string };

export type Block = {
  title: string;
  intro?: string;
  items: Item[];
};

export type Content = {
  slug: string;
  eyebrow: string;
  h1: string;
  intro: string;
  buttonText?: string;
  badge?: { big: string; small: string; bigFirst?: boolean };
  audiences: string[];
  about?: Block;
  services: Block;
  blocks: Block[];
  reasons: Block;
  howTitle?: string;
  steps: Item[];
  faqIntro: string;
  faqs: { q: string; a: string }[];
  quoteIntro?: string;
  next?: string[];
  form: { source: string; detailsLabel: string };
  schema: { name: string; serviceType: string; description: string };
};

const cta =
  "inline-block rounded-full bg-brand-coral px-8 py-4 text-base font-semibold text-brand-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink";

const h2 = "max-w-3xl text-balance text-[32px] font-bold leading-[1.1] tracking-tight sm:text-[44px]";

const screen = "mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 py-16";

type Bg = "stone" | "ink" | "paper";

const bgClass: Record<Bg, string> = {
  stone: "bg-brand-stone",
  ink: "bg-brand-ink text-brand-paper",
  paper: "bg-brand-paper",
};

// Alternate section backgrounds so two neighbours never match. The hero and the
// FAQ are paper, so the first section is not paper and the last is not paper.
function pickBackgrounds(count: number): Bg[] {
  const prefs: Bg[] = ["stone", "ink", "paper", "stone", "paper", "ink"];
  const out: Bg[] = [];
  let prev: Bg = "paper";
  for (let i = 0; i < count; i++) {
    const last = i === count - 1;
    const order = [prefs[i % prefs.length], "stone", "ink", "paper"] as Bg[];
    const pick = order.find((b) => b !== prev && !(last && b === "paper")) ?? "stone";
    out.push(pick);
    prev = pick;
  }
  return out;
}

function ItemsGrid({ items, ink }: { items: Item[]; ink: boolean }) {
  const muted = ink ? "text-brand-soft" : "text-brand-muted";
  const line = ink ? "border-brand-paper/30" : "border-brand-ink";
  if (items.length <= 3) {
    return (
      <ul className={`mt-12 grid gap-10 md:gap-12 ${items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {items.map((x) => (
          <li key={x.title} className={`border-t-2 ${line} pt-6`}>
            <h3 className="text-xl font-semibold sm:text-[26px] sm:leading-tight">{x.title}</h3>
            <p className={`mt-3 text-[17px] sm:text-lg ${muted}`}>{x.text}</p>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
      {items.map((x) => (
        <li key={x.title} className={`border-t ${ink ? "border-brand-paper/30" : "border-brand-ink/20"} pt-6`}>
          <h3 className="flex items-center gap-3 text-lg font-semibold sm:text-[22px] sm:leading-tight">
            <span aria-hidden="true" className="size-3 shrink-0 rounded-full bg-brand-coral" />
            {x.title}
          </h3>
          <p className={`mt-2 text-base sm:text-[17px] ${muted}`}>{x.text}</p>
        </li>
      ))}
    </ul>
  );
}

function BlockSection({ block, bg }: { block: Block; bg: Bg }) {
  const ink = bg === "ink";
  return (
    <section className={bgClass[bg]}>
      <div className={screen}>
        <h2 className={h2}>{block.title}</h2>
        {block.intro && (
          <p className={`mt-6 max-w-2xl text-[17px] sm:text-lg ${ink ? "text-brand-soft" : "text-brand-muted"}`}>
            {block.intro}
          </p>
        )}
        <ItemsGrid items={block.items} ink={ink} />
      </div>
    </section>
  );
}

const defaultNext = [
  "You send us a few details",
  "We reply with a free quote",
  "We agree the work and get started",
];

export default function ServicePage({ c }: { c: Content }) {
  const siteUrl = "https://www.rareinput.com";
  const pageUrl = `${siteUrl}/${c.slug}`;
  const sections: Block[] = [...(c.about ? [c.about] : []), c.services, ...c.blocks, c.reasons];
  // sections + the "How it works" timeline
  const bgs = pickBackgrounds(sections.length + 1);
  const howBg = bgs[bgs.length - 1];
  const next = c.next ?? defaultNext;
  const badge = c.badge ?? { big: "Free", small: "quote first" };
  const button = c.buttonText ?? "Get a free quote";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "rare Input",
        url: siteUrl,
        sameAs: [
          "https://www.linkedin.com/company/rareinput/",
          "https://www.instagram.com/rareinput.io",
          "https://www.facebook.com/rareinput",
          "https://x.com/rareinput",
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: c.schema.name,
        serviceType: c.schema.serviceType,
        url: pageUrl,
        provider: { "@id": `${siteUrl}/#organization` },
        description: c.schema.description,
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main>
        <section className="mx-auto grid min-h-svh max-w-6xl content-center items-center gap-12 px-6 py-12 lg:grid-cols-[1.25fr_1fr] lg:gap-x-12 lg:gap-y-10">
          <div>
            <p className="text-base font-semibold uppercase tracking-wide text-brand-muted">{c.eyebrow}</p>
            <h1 className="mt-5 text-balance text-[40px] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]">
              {c.h1}
            </h1>
            <p className="mt-6 max-w-xl text-[17px] sm:text-lg">{c.intro}</p>
            <a href="#start" className={`${cta} mt-8`}>
              {button}
            </a>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[400px]">
            <div className="absolute inset-[6%] flex flex-col items-center justify-center rounded-full bg-brand-coral text-center">
              {badge.bigFirst ? (
                <>
                  <p className="text-5xl font-bold leading-none sm:text-6xl">{badge.big}</p>
                  <p className="mt-2 text-xl font-semibold">{badge.small}</p>
                </>
              ) : (
                <>
                  <p className="text-xl font-semibold">{badge.small}</p>
                  <p className="text-5xl font-bold leading-none sm:text-6xl">{badge.big}</p>
                </>
              )}
            </div>
          </div>
          <ul className="flex flex-wrap gap-3 lg:col-span-2">
            {c.audiences.map((a) => (
              <li key={a} className="rounded-full bg-brand-stone px-5 py-2.5 text-base font-semibold">
                {a}
              </li>
            ))}
          </ul>
        </section>

        {sections.map((b, i) => (
          <BlockSection key={b.title} block={b} bg={bgs[i]} />
        ))}

        <section className={bgClass[howBg]}>
          <div className={screen}>
            <h2 className={`${h2} md:mx-auto md:text-center`}>{c.howTitle ?? "How It Works"}</h2>
            <StepTimeline
              steps={c.steps}
              tone={howBg === "ink" ? "dark" : howBg === "stone" ? "light" : "paper"}
              id="how-step"
            />
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:py-32">
          <div className="lg:sticky lg:top-12 lg:self-start">
            <h2 className={h2}>Got Any Questions?</h2>
            <p className="mt-6 max-w-sm text-[17px] text-brand-muted sm:text-lg">{c.faqIntro}</p>
          </div>
          <div className="divide-y divide-brand-ink/20 border-y border-brand-ink/20">
            {c.faqs.map((f) => (
              <details key={f.q} name="faq" className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-3xl leading-none transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-[17px] text-brand-muted sm:text-lg">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="start" className="border-y border-brand-ink/10 bg-brand-stone py-24 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-24">
            <div>
              <h2 className={h2}>Get Your Free Quote.</h2>
              <p className="mt-6 max-w-md text-[17px] text-brand-muted sm:text-lg">
                {c.quoteIntro ?? "Tell us what you need. We will reply with a free quote."}
              </p>
              <ol className="mt-12 space-y-6">
                {next.map((n, i) => (
                  <li key={n} className="flex items-center gap-5 text-[17px] font-semibold sm:text-lg">
                    <span
                      aria-hidden="true"
                      className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-coral text-xl font-bold"
                    >
                      {i + 1}
                    </span>
                    {n}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-[28px] bg-brand-paper p-8 sm:p-10">
              <ShopifyForm
                source={c.form.source}
                detailsLabel={c.form.detailsLabel}
                buttonText={button}
              />
            </div>
          </div>
        </section>
      </main>
      <footer className="px-6 py-10 text-center text-base text-brand-muted">
        © 2026 rare Input
      </footer>
    </>
  );
}
