import ShopifyForm from "../shopify-development-services/shopify-form";

const cta =
  "inline-block rounded-full bg-brand-coral px-8 py-4 text-base font-semibold text-brand-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink";

const h2 = "max-w-3xl text-balance text-[32px] font-bold leading-[1.1] tracking-tight sm:text-[44px]";

const audiences = [
  "Businesses that need a website",
  "Teams that need a web app or portal",
  "Brands with an outdated website",
];

const services = [
  {
    title: "Business Website Development",
    text: "A clear, good-looking website for your company, built from your design and easy to update.",
  },
  {
    title: "Custom Website Development",
    text: "A custom-coded website built to your needs, using tools such as Next.js and Laravel.",
  },
  {
    title: "Web App and Portal Development",
    text: "Web apps and portals that do exactly what your business needs, built from scratch.",
  },
  {
    title: "Website Redesign",
    text: "A new design and build for your existing website, so it looks right and works better.",
  },
];

const reasons = [
  { title: "Free Quote First", text: "You know the price before you commit to anything." },
  {
    title: "Built Around Your Design",
    text: "We build what you approved, not a template with your logo on it.",
  },
  {
    title: "Care After Launch",
    text: "We can keep your website updated and running well once it is live.",
  },
];

const steps = [
  { title: "Talk", text: "You tell us what your website needs to do." },
  { title: "Quote", text: "We agree the work and send you a free quote." },
  { title: "Build", text: "We design and build your website and show you the progress." },
  { title: "Launch", text: "We launch your website and can look after it afterwards." },
];

const next = [
  "You send us a few details",
  "We reply with a free quote",
  "We agree the work and get started",
];

const faqs = [
  {
    q: "What do website development services include?",
    a: "Business websites, custom-coded websites, web apps and portals, and redesigns of existing websites.",
  },
  {
    q: "How much does website development cost?",
    a: "It depends on what your website needs to do. We send a free quote first, so you know the price before you commit.",
  },
  {
    q: "Can you build a website for my business?",
    a: "Yes. We build the website from your design, so it looks the way you planned.",
  },
  {
    q: "Can you build a custom website or web app?",
    a: "Yes. We build custom-coded websites, web apps and portals, using tools such as Next.js and Laravel.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. We give your current website a new design and build, so it looks right and works better.",
  },
  {
    q: "Do you look after the website after launch?",
    a: "Yes. We can keep your website updated and running well once it is live.",
  },
];

const siteUrl = "https://www.rareinput.com";
const pageUrl = `${siteUrl}/website-development-services`;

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
      name: "Website development services",
      serviceType: "Website development",
      url: pageUrl,
      provider: { "@id": `${siteUrl}/#organization` },
      description:
        "Business website development, custom website development, web apps and portals, and website redesign.",
    },
  ],
};

export default function WebsiteDevelopmentServices() {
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
              Website development company
            </p>
            <h1 className="mt-5 text-balance text-[40px] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]">
              Website Development Services for Your Business.
            </h1>
            <p className="mt-6 max-w-xl text-[17px] sm:text-lg">
              rare Input is a website development company. Our website development services cover business websites, custom websites, web apps and portals, and redesigns. You get a free quote first.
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
            <h2 className={h2}>Our Website Development Services</h2>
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
            <h2 className={h2}>Why Choose Our Website Development Company</h2>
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
            <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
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
          <h2 className={h2}>Website Development FAQs</h2>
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
                Tell us about your website. We will reply with a free quote.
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
                source="website-services"
                detailsLabel="Tell us about your website"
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
