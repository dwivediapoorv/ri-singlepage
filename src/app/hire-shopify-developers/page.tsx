import ShopifyForm from "../shopify-development-services/shopify-form";

const cta =
  "inline-block rounded-full bg-brand-coral px-8 py-4 text-base font-semibold text-brand-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink";

const h2 = "max-w-3xl text-balance text-[32px] font-bold leading-[1.1] tracking-tight sm:text-[44px]";

const audiences = [
  "Need a developer every month",
  "Need a few hours of help",
  "Need a developer and a designer",
];

const ways = [
  {
    title: "Full-Time Dedicated Developer",
    text: "One developer works only on your store, billed monthly. Best for ongoing features, fixes and new builds.",
  },
  {
    title: "Part-Time Developer",
    text: "A fixed number of hours each month, for a store that needs steady work but not a full-time developer.",
  },
  {
    title: "Hours Bank (On-Demand)",
    text: "Pay for hours and use them when you need them. There is no monthly commitment.",
  },
  {
    title: "Small Team (Developer and Designer)",
    text: "A developer and a designer working together on your redesign or new build.",
  },
];

const skills = [
  {
    title: "Themes and Online Store 2.0",
    text: "Custom Liquid themes, sections and metafields on Online Store 2.0, built to your design.",
  },
  {
    title: "Custom Apps and Integrations",
    text: "Private and public Shopify apps, API work and links to the third-party tools you use.",
  },
  {
    title: "Shopify Plus and Checkout",
    text: "Development for Shopify Plus stores, including checkout extensibility.",
  },
  {
    title: "Speed, Fixes and Ongoing Support",
    text: "Speed improvements, bug fixes and regular updates, so your store keeps running well.",
  },
];

const reasons = [
  {
    title: "We Are a Shopify Partner",
    text: "rare Input is a Shopify agency and a Shopify Partner. Shopify is what we build on, every day.",
  },
  {
    title: "One Point of Contact",
    text: "Your project manager is the person you talk to. Your developer can join your calls.",
  },
  {
    title: "Works With Your Hours",
    text: "Our developers overlap with US, UK and Australian working hours.",
  },
  {
    title: "A Different Developer If Needed",
    text: "If it is not a good fit, you can ask for a different developer.",
  },
];

const steps = [
  { title: "Talk", text: "You tell us what you need and how you want to hire." },
  { title: "Quote", text: "We agree the work and send a free quote before you commit." },
  { title: "Start", text: "Your developer can start within a week." },
];

const industries = [
  "Beauty and Personal Care",
  "Fashion and Apparel",
  "Print on Demand",
  "Personalised Gifts",
  "Health and Wellness",
];

const next = [
  "You send us a few details",
  "We reply with a free quote",
  "Your developer can start within a week",
];

const faqs = [
  {
    q: "How do I hire a Shopify developer?",
    a: "Tell us what you need and how you want to hire, using the form on this page. We reply with a free quote, and once you agree, a developer can start within a week.",
  },
  {
    q: "How much does it cost to hire a Shopify developer?",
    a: "It depends on how you hire and what the work involves. A dedicated developer is billed monthly. We send a free quote first, so you know the price before you commit.",
  },
  {
    q: "What is the difference between a dedicated and a part-time developer?",
    a: "A dedicated developer works only on your store and is billed monthly. A part-time developer works a fixed number of hours each month, which suits a store that needs steady work but not a full-time person.",
  },
  {
    q: "Can I hire a Shopify developer for just a few hours?",
    a: "Yes. With an hours bank you pay for hours and use them when you need them, with no monthly commitment.",
  },
  {
    q: "How quickly can a Shopify developer start?",
    a: "A developer can start within a week of us agreeing the work.",
  },
  {
    q: "Will I talk to the developer directly?",
    a: "Your project manager is your point of contact. Your developer can join your calls whenever you need them.",
  },
  {
    q: "Do your developers work in my time zone?",
    a: "Our developers overlap with US, UK and Australian working hours.",
  },
  {
    q: "What if the developer is not a good fit?",
    a: "Tell us, and you can ask for a different developer.",
  },
  {
    q: "Are your developers Shopify experts?",
    a: "Our developers work on Shopify every day, building themes, apps and Shopify Plus stores. rare Input is a Shopify agency and a Shopify Partner.",
  },
  {
    q: "What can a Shopify developer do for my store?",
    a: "They build and update themes on Online Store 2.0, create custom apps and integrations, work on Shopify Plus stores and checkout, and handle speed work, fixes and updates.",
  },
];

const siteUrl = "https://www.rareinput.com";
const pageUrl = `${siteUrl}/hire-shopify-developers`;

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
      name: "Hire Shopify developers",
      serviceType: "Dedicated Shopify developer hiring",
      url: pageUrl,
      provider: { "@id": `${siteUrl}/#organization` },
      description:
        "Hire dedicated, part-time or on-demand Shopify developers for themes, custom apps, Shopify Plus and ongoing support.",
    },
  ],
};

export default function HireShopifyDevelopers() {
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
              Dedicated Shopify developers
            </p>
            <h1 className="mt-5 text-balance text-[40px] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]">
              Hire Shopify Developers for Your Store.
            </h1>
            <p className="mt-6 max-w-xl text-[17px] sm:text-lg">
              Hire a dedicated developer, a part-time developer or a small team from rare Input, a Shopify agency in India. Our developers are Shopify experts in themes, custom apps and Shopify Plus, and one can start within a week.
            </p>
            <a href="#start" className={`${cta} mt-8`}>
              Hire a Shopify Developer
            </a>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[400px]">
            <div className="absolute inset-[6%] flex flex-col items-center justify-center rounded-full bg-brand-coral text-center">
              <p className="text-xl font-semibold">Start within</p>
              <p className="text-5xl font-bold leading-none sm:text-6xl">a week</p>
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
            <h2 className={h2}>Ways to Hire a Shopify Developer</h2>
            <ul className="mt-12 border-b border-brand-ink/20">
              {ways.map((o) => (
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
            <h2 className={h2}>What Our Shopify Developers Build</h2>
            <p className="mt-6 max-w-xl text-[17px] sm:text-lg text-brand-muted">
              Our Shopify experts work on every part of a store.
            </p>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2">
              {skills.map((s) => (
                <li key={s.title} className="rounded-[28px] bg-brand-paper p-6 sm:p-8">
                  <h3 className="text-xl font-semibold sm:text-[26px] sm:leading-tight">{s.title}</h3>
                  <p className="mt-3 text-[17px] sm:text-lg text-brand-muted">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
          <h2 className={h2}>Why Hire Shopify Developers From rare Input</h2>
          <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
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
        </section>

        <section className="bg-brand-ink py-24 text-brand-paper lg:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className={h2}>How Hiring Works</h2>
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

        <section className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
          <h2 className={h2}>Shopify Development for Your Industry</h2>
          <p className="mt-6 max-w-xl text-[17px] sm:text-lg text-brand-muted">
            We have worked with brands in these industries.
          </p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((i) => (
              <li key={i} className="rounded-[28px] bg-brand-stone p-6 sm:p-8">
                <h3 className="text-xl font-semibold sm:text-[26px] sm:leading-tight">{i}</h3>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-3xl px-6 pb-24 lg:pb-32">
          <h2 className={h2}>Hire Shopify Developers FAQs</h2>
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
              <h2 className={h2}>Hire a Shopify Developer.</h2>
              <p className="mt-6 max-w-md text-[17px] sm:text-lg text-brand-muted">
                Tell us about your project and how you would like to hire. We will reply with a free quote.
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
                source="hire-developers"
                detailsLabel="Tell us what you need"
                buttonText="Hire a Shopify Developer"
              />
            </div>
          </div>
        </section>
      </main>
      <footer className="px-6 py-10 text-center text-base text-brand-muted">
        © 2026 rare Input · Noida, India
      </footer>
    </>
  );
}
