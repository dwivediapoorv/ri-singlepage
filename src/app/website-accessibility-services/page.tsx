import ShopifyForm from "../shopify-development-services/shopify-form";

const cta =
  "inline-block rounded-full bg-brand-coral px-8 py-4 text-base font-semibold text-brand-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink";

const h2 = "max-w-3xl text-balance text-[32px] font-bold leading-[1.1] tracking-tight sm:text-[44px]";

const audiences = [
  "Sites that have had an accessibility complaint",
  "Businesses that want an accessible site",
  "Stores with accessibility issues",
];

const services = [
  {
    title: "Accessibility Audit",
    text: "We check your website for accessibility issues, such as problems for screen reader and keyboard users.",
  },
  {
    title: "Accessibility Fixes",
    text: "We fix the issues we find, working towards the WCAG guidelines.",
  },
  {
    title: "Accessible Design and Development",
    text: "We build accessibility into new pages, so you do not have to fix them later.",
  },
];

const reasons = [
  {
    title: "Free Quote First",
    text: "You know the price before you commit to anything.",
  },
  {
    title: "A Clear Plan",
    text: "We agree the work with you before we start.",
  },
  {
    title: "Fixes, Not Just a Report",
    text: "We fix the issues as part of the work, not only list them.",
  },
];

const steps = [
  {
    title: "Talk",
    text: "You tell us what you want to achieve.",
  },
  {
    title: "Quote",
    text: "We agree the work and send you a free quote.",
  },
  {
    title: "Start",
    text: "We start the work and show you the progress.",
  },
];

const next = [
  "You send us a few details",
  "We reply with a free quote",
  "We agree the work and get started",
];

const faqs = [
  {
    q: "What do website accessibility services include?",
    a: "An accessibility audit, fixes and accessible design.",
  },
  {
    q: "How much do website accessibility services cost?",
    a: "It depends on what you need. We send a free quote first, so you know the price before you commit.",
  },
  {
    q: "What is website accessibility?",
    a: "It means people with disabilities, for example people who use a screen reader or only a keyboard, can use your website.",
  },
  {
    q: "Will this make my website ADA compliant?",
    a: "We fix accessibility issues and work towards the WCAG guidelines. We cannot give legal advice and nobody can promise full legal compliance, so please ask a lawyer about legal questions.",
  },
  {
    q: "What is WCAG?",
    a: "WCAG is a set of guidelines for making websites accessible. It is the standard most accessibility work follows.",
  },
  {
    q: "How do I get started?",
    a: "Fill in the form on this page. We reply with a free quote.",
  },
];

const siteUrl = "https://www.rareinput.com";
const pageUrl = `${siteUrl}/website-accessibility-services`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "rare Input",
      url: siteUrl,
      address: { "@type": "PostalAddress", addressLocality: "Noida", addressCountry: "IN" },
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
      name: "Website Accessibility services",
      serviceType: "Website Accessibility",
      url: pageUrl,
      provider: { "@id": `${siteUrl}/#organization` },
      description:
        "An accessibility audit, fixes and accessible design.",
    },
  ],
};

export default function WebsiteAccessibilityServices() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main>
        <section className="mx-auto grid min-h-svh max-w-6xl content-center items-center gap-12 px-6 py-12 lg:grid-cols-[1.25fr_1fr] lg:gap-x-12 lg:gap-y-10">
          <div>
            <p className="text-base font-semibold uppercase tracking-wide text-brand-muted">
              Website accessibility company
            </p>
            <h1 className="mt-5 text-balance text-[40px] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]">
              Website Accessibility Services for Your Business.
            </h1>
            <p className="mt-6 max-w-xl text-[17px] sm:text-lg">
              rare Input offers website accessibility services. Our website accessibility services cover an accessibility audit, fixes and accessible design. You get a free quote first.
            </p>
            <a href="#start" className={`${cta} mt-8`}>
              Get a free quote
            </a>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[400px]">
            <div className="absolute inset-[6%] flex flex-col items-center justify-center rounded-full bg-brand-coral text-center">
              <p className="text-5xl font-bold leading-none sm:text-6xl">Free</p>
              <p className="mt-2 text-xl font-semibold">quote first</p>
            </div>
          </div>
          <ul className="flex flex-wrap gap-3 lg:col-span-2">
            {audiences.map((a) => (
              <li key={a} className="rounded-full bg-brand-stone px-5 py-2.5 text-base font-semibold">
                {a}
              </li>
            ))}
          </ul>
        </section>

        <section className="pb-24 lg:pb-32">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className={h2}>Our Website Accessibility Services</h2>
            <ul className="mt-12 border-b border-brand-ink/20">
              {services.map((o) => (
                <li
                  key={o.title}
                  className="grid gap-3 border-t border-brand-ink/20 py-8 md:grid-cols-[1fr_1.1fr] md:gap-12"
                >
                  <h3 className="flex items-center gap-4 text-xl font-semibold sm:text-[26px] sm:leading-tight">
                    <span aria-hidden="true" className="size-4 shrink-0 rounded-full bg-brand-coral" />
                    {o.title}
                  </h3>
                  <p className="text-[17px] sm:text-lg text-brand-muted">{o.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-brand-stone py-24 lg:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className={h2}>Why Choose Our Website Accessibility Services</h2>
            <ul className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">
              {reasons.map((r) => (
                <li key={r.title} className="border-t-2 border-brand-ink pt-6">
                  <h3 className="flex items-center gap-4 text-xl font-semibold">
                    <span aria-hidden="true" className="size-4 shrink-0 rounded-full bg-brand-coral" />
                    {r.title}
                  </h3>
                  <p className="mt-3 text-[17px] sm:text-lg text-brand-muted">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-brand-ink py-24 text-brand-paper lg:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className={h2}>How It Works</h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span
                    aria-hidden="true"
                    className="flex size-14 items-center justify-center rounded-full bg-brand-coral text-2xl font-bold text-brand-ink"
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-6 text-xl font-semibold sm:text-[26px] sm:leading-tight">{s.title}</h3>
                  <p className="mt-3 text-[17px] sm:text-lg text-brand-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-24 lg:py-32">
          <h2 className={h2}>Website Accessibility FAQs</h2>
          <div className="mt-12 divide-y divide-brand-ink/20 border-y border-brand-ink/20">
            {faqs.map((f) => (
              <details key={f.q} name="faq" className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-3xl leading-none transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-[17px] sm:text-lg text-brand-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="start" className="border-y border-brand-ink/10 bg-brand-stone py-24 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-24">
            <div>
              <h2 className={h2}>Get Your Free Quote.</h2>
              <p className="mt-6 max-w-md text-[17px] sm:text-lg text-brand-muted">
                Tell us what you need. We will reply with a free quote.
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
                source="accessibility"
                detailsLabel="Tell us what you need"
                buttonText="Get a free quote"
              />
            </div>
          </div>
        </section>
      </main>
      <footer className="px-6 py-10 text-center text-base text-brand-muted">
        © 2026 rare Input · Noida
      </footer>
    </>
  );
}
