import Image from "next/image";
import ShopifyForm from "./shopify-form";
import WorkCarousel from "./work-carousel";

const cta =
  "inline-block rounded-full bg-brand-coral px-8 py-4 text-base font-semibold text-brand-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink";

const h2 = "max-w-3xl text-balance text-[32px] font-bold leading-[1.1] tracking-tight sm:text-[44px]";

const audiences = [
  "Launching your first store",
  "Redesigning your current store",
  "Moving to Shopify from another platform",
  "Fixing speed, search or checkout problems",
];

const services = [
  {
    title: "Custom Shopify Development",
    text: "Custom Shopify development built around how you sell. Filters, bundles, upsells, wishlists and the features your store needs, made to fit your brand and not a template.",
  },
  {
    title: "Shopify Website Design Services",
    text: "Shopify website design that looks right on a phone and makes buying easy. We design the pages first, then build exactly what you approved.",
  },
  {
    title: "Shopify Theme Development",
    text: "Shopify theme development from scratch. A custom theme made for your brand, with sections you can edit yourself in the theme editor.",
  },
  {
    title: "Shopify Custom App Development",
    text: "Shopify custom app development for the things off-the-shelf apps don't do. We build apps and integrations that fit how your business works.",
  },
  {
    title: "Shopify Plus Development",
    text: "Shopify Plus development for larger stores, including custom checkout work and integrations with the tools you already use.",
  },
  {
    title: "Shopify Migration Services",
    text: "Moving from WordPress, WooCommerce or Magento? We move your products, pages and content to Shopify and set the store up to sell from day one.",
  },
];

const reasons = [
  { title: "We Are a Shopify Partner", text: "Shopify is what we build on, every day." },
  { title: "One Team, Start to Finish", text: "The same people design, build and launch your store." },
  { title: "A Clear Quote First", text: "You get a price and a launch date before you commit." },
  { title: "We Stay After Launch", text: "Fixes, updates and new features whenever you need them." },
];

const industries = [
  "Beauty and Personal Care",
  "Fashion and Apparel",
  "Print on Demand",
  "Personalised Gifts",
  "Health and Wellness",
];

const engagements = [
  {
    title: "A Project",
    text: "You have a store to build, redesign or move. We agree the scope, send a quote and a launch date, and deliver it.",
  },
  {
    title: "A Dedicated Developer",
    text: "You want a Shopify developer working with you every month. Hire a dedicated Shopify developer for ongoing features, fixes and improvements.",
  },
];

const steps = [
  { title: "Talk", text: "You tell us about your products and your customers." },
  { title: "Quote", text: "You get a free quote and a launch date before you commit." },
  { title: "Build", text: "We design and build it on Shopify, and test every page." },
  { title: "Launch", text: "We go live together, and stay close for what comes next." },
];

const next = [
  "You send us a few details",
  "We reply with a price and a launch date",
  "You decide, with no pressure",
];

const integrations = [
  { title: "ERP, CRM and accounting", text: "Orders, customers and products flow between Shopify and the systems your team already runs the business on." },
  { title: "Inventory, shipping and fulfilment", text: "Stock levels stay right across channels, and shipping and delivery updates reach your customers without manual work." },
  { title: "Analytics and marketing tools", text: "We set up tracking and connect your marketing platforms, then check the numbers match before launch." },
];

const speedSeo = [
  { title: "Store speed", text: "We review images, theme code and the scripts your apps add, then remove what slows the store down." },
  { title: "Technical SEO", text: "Clean page structure, structured data and indexing set up properly, so search engines can read your store." },
  { title: "Mobile experience", text: "We test product pages, cart and checkout on real phone sizes, because most of your shoppers use one." },
  { title: "Testing before launch", text: "Product options, cart, checkout and every connected tool are tested before your store goes live." },
];

const migrationSteps = [
  { title: "Audit", text: "We review your current store: products, pages, URLs, apps and anything custom." },
  { title: "Plan the data and URLs", text: "We map products, customers and orders, and plan redirects for the pages that matter." },
  { title: "Build and test", text: "We build the Shopify store, connect the tools you need and test the full buying journey." },
  { title: "Launch and monitor", text: "We launch together, check redirects and tracking, and fix any issue that appears after." },
];

const faqs = [
  {
    q: "How much does a Shopify store cost?",
    a: "It depends on what your store needs: how many products you have, how custom the design is, which apps you need and whether you are moving from another platform. Tell us about it and we will send a free quote, so you know the price before you commit.",
  },
  {
    q: "How much does Shopify website development cost?",
    a: "A simple store costs less than one with custom features or a custom app. We scope the work first and give you one clear quote. There are no surprises later.",
  },
  {
    q: "How does your pricing work?",
    a: "For a project, you get a quote for the agreed scope. If you hire a dedicated Shopify developer, you pay monthly. Either way, you see the price before we start.",
  },
  {
    q: "How long does it take to set up a Shopify store?",
    a: "It depends on the project. You get a launch date with your quote. One recent store went live in 30 days.",
  },
  {
    q: "Can you move my store from another platform?",
    a: "Yes. We move stores from WordPress, WooCommerce and Magento to Shopify, and set up your store so you can sell from day one.",
  },
  {
    q: "Who owns the store?",
    a: "You do. The store, your content and your customer details belong to you.",
  },
  {
    q: "What happens after launch?",
    a: "We stay close. You can ask us for fixes, updates and new features whenever you need them.",
  },
  {
    q: "Will my search rankings stay the same after I move to Shopify?",
    a: "No agency can promise that, and we will not. What we do is lower the risk: we list your important pages, redirect each one to its new address, carry over page titles and descriptions, and check search and analytics after launch.",
  },
  {
    q: "Can you connect Shopify to our ERP, CRM or inventory system?",
    a: "Usually yes, if the system has an API we can use. We look at what it supports first, then tell you what can be connected, such as products, stock, customers and orders, before you commit.",
  },
  {
    q: "Do you offer ongoing Shopify support after launch?",
    a: "Yes. We can fix bugs, update your theme, add features and review speed on a monthly plan or as one-off jobs. We agree how support works before the project starts.",
  },
  {
    q: "Can you build a custom Shopify app?",
    a: "Yes, when an app from the Shopify App Store does not do what you need. We start by checking that a ready-made app really cannot do it, so you only pay for custom work when it is worth it.",
  },
];

const siteUrl = "https://www.rareinput.com";
const pageUrl = `${siteUrl}/shopify-development-services`;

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
      name: "Shopify development services",
      serviceType: "Shopify development",
      url: pageUrl,
      provider: { "@id": `${siteUrl}/#organization` },
      description:
        "Custom Shopify development services: store design, theme development, custom app development, Shopify Plus development and migration to Shopify.",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function ShopifyLanding() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main>
        <div className="flex min-h-svh flex-col">
        <section className="mx-auto grid w-full flex-1 max-w-6xl content-center items-center gap-12 px-6 py-12 lg:grid-cols-[1.25fr_1fr] lg:gap-x-12 lg:gap-y-10">
          <div>
            <p className="text-base font-semibold uppercase tracking-wide text-brand-muted">
              Shopify development company
            </p>
            <h1 className="mt-5 text-balance text-[40px] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]">
              Shopify Development Services Built to Sell.
            </h1>
            <p className="mt-6 max-w-xl text-[17px] sm:text-lg">
              rare Input is a Shopify development agency. Our custom Shopify development services cover store design, themes, apps, Shopify Plus and migration. You get a free quote first.
            </p>
            <a href="#start" className={`${cta} mt-8`}>
              Get a free quote
            </a>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[400px]">
            <div aria-hidden="true" className="absolute inset-[6%] rounded-full bg-brand-coral" />
            <Image
              src="/c3-store.jpg"
              alt="Custom Shopify development: a store we built, shown on a phone"
              width={600}
              height={900}
              priority
              className="absolute left-1/2 top-[3%] w-[50%] -translate-x-1/2 rotate-[4deg] rounded-[28px] border-[6px] border-brand-ink"
            />
          </div>
          <ul className="flex flex-wrap gap-3 lg:col-span-2">
            {audiences.map((a) => (
              <li key={a} className="rounded-full bg-brand-stone px-5 py-2.5 text-base font-semibold">
                {a}
              </li>
            ))}
          </ul>
        </section>

        <div className="bg-brand-ink text-brand-paper">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-3 px-6 py-6 text-center sm:flex-row sm:gap-5">
            <span className="inline-flex items-center gap-3 rounded-full border border-brand-paper/30 px-5 py-2 text-base font-semibold sm:text-lg">
              <span aria-hidden="true" className="size-3 rounded-full bg-brand-coral" />
              Shopify Partner
            </span>
            <p className="text-[17px] text-brand-soft sm:text-lg">
              rare Input is a Shopify Partner. You get a free quote before you commit.
            </p>
          </div>
        </div>
        </div>

        <section className="bg-brand-stone">
          <div className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 py-16">
            <h2 className={h2}>Our Shopify Development Services</h2>
            <ul className="mt-10 grid gap-x-16 border-b border-brand-ink/20 md:grid-cols-2">
              {services.map((o) => (
                <li key={o.title} className="border-t border-brand-ink/20 py-6">
                  <h3 className="flex items-center gap-3 text-lg font-semibold sm:text-[22px] sm:leading-tight">
                    <span aria-hidden="true" className="size-3 shrink-0 rounded-full bg-brand-coral" />
                    {o.title}
                  </h3>
                  <p className="mt-2 text-base text-brand-muted sm:text-[17px]">{o.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-brand-ink py-24 text-brand-paper lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-16">
          <div className="mx-auto mb-6 w-full max-w-6xl px-6">
            <h2 className="text-base font-semibold uppercase tracking-wide text-brand-soft">Our work</h2>
          </div>
          <WorkCarousel labels={["Clean & Conscious Care", "Inavshi"]}>
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-24">
            <div>
              <h3 className={h2}>A Store Made for a Small-Batch Care Brand.</h3>
              <p className="mt-6 max-w-xl text-[17px] sm:text-lg text-brand-soft">
                Clean &amp; Conscious Care makes handmade personal care products. We built its custom Shopify theme to the founder&rsquo;s brief. The store went live in 30 days.
              </p>
              <figure className="mt-10 max-w-xl border-l-4 border-brand-coral pl-6">
                <blockquote className="text-lg font-medium leading-snug sm:text-xl">
                  &ldquo;I make and pack everything myself, so I needed one team to handle the digital side. rare Input built our store, took it live in 30 days, and I haven&rsquo;t had to chase anyone since.&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-base text-brand-soft">
                  <span className="font-semibold text-brand-paper">Charu Varshney</span>, Founder, Clean &amp; Conscious Care
                </figcaption>
              </figure>
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-[520px]">
              <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-brand-coral" />
              <Image
                src="/c3-store.jpg"
                alt="Shopify website development project: the Clean & Conscious Care home page on a phone"
                width={600}
                height={900}
                className="absolute left-[4%] top-[6%] w-[44%] -rotate-[4deg] rounded-[28px] border-[6px] border-brand-ink"
              />
              <Image
                src="/c3-collection.jpg"
                alt="Shopify store design services: the Clean & Conscious Care hair care collection on a phone"
                width={600}
                height={900}
                className="absolute bottom-[2%] right-[4%] w-[44%] rotate-[4deg] rounded-[28px] border-[6px] border-brand-ink"
              />
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
              <div>
                <h3 className={h2}>
                  A Custom Website for a Print‑on‑Demand Brand
                </h3>
                <p className="mt-6 max-w-xl text-[17px] sm:text-lg text-brand-soft">
                  Inavshi prints mugs and water bottles with customer photos, names and logos, for single gifts and bulk orders. We built and manage its website, and we moved it to Shopify.
                </p>
                <figure className="mt-10 max-w-xl border-l-4 border-brand-coral pl-6">
                  <blockquote className="text-lg font-medium leading-snug sm:text-xl">
                    &ldquo;rare Input made our transition from a custom-built platform to Shopify seamless. Their team understood our business requirements, paid attention to the finer details, and ensured the new store was built with a strong focus on user experience, functionality, and scalability&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 text-base text-brand-soft">
                    <span className="font-semibold text-brand-paper">Seema Sharma</span>, Founder, Inavshi
                  </figcaption>
                </figure>
              </div>
              <div className="relative mx-auto aspect-square w-full max-w-[520px] lg:order-first">
                <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-brand-coral" />
                <Image
                  src="/inavshi-home.jpg"
                  alt="Inavshi's website on a phone: the home page for custom printed mugs and water bottles"
                  width={600}
                  height={900}
                  className="absolute left-[4%] top-[6%] w-[44%] -rotate-[4deg] rounded-[28px] border-[6px] border-brand-ink"
                />
                <Image
                  src="/inavshi-studio.jpg"
                  alt="Inavshi's mug design tool on a phone, where customers type a name and pick colours"
                  width={600}
                  height={900}
                  className="absolute bottom-[2%] right-[4%] w-[44%] rotate-[4deg] rounded-[28px] border-[6px] border-brand-ink"
                />
              </div>
            </div>
          </div>
          </WorkCarousel>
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

        <section className="bg-brand-stone">
          <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
          <h2 className={h2}>Why Choose Our Shopify Development Agency</h2>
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
          </div>
        </section>

        <section className="bg-brand-paper">
          <div className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 py-16">
            <h2 className={h2}>Shopify Integrations With the Tools You Already Use</h2>
            <p className="mt-6 max-w-2xl text-[17px] sm:text-lg text-brand-muted">
              Your store should not work alone. We connect Shopify to the systems behind your business, so your team stops copying data by hand.
            </p>
            <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
              {integrations.map((x) => (
                <li key={x.title} className="border-t-2 border-brand-ink pt-6">
                  <h3 className="text-xl font-semibold sm:text-[26px] sm:leading-tight">{x.title}</h3>
                  <p className="mt-3 text-[17px] sm:text-lg text-brand-muted">{x.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-brand-stone">
          <div className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 py-16">
            <h2 className={h2}>Shopify Speed and Technical SEO</h2>
            <p className="mt-6 max-w-2xl text-[17px] sm:text-lg text-brand-muted">
              A store can look great and still be slow or hard for search engines to read. We fix what sits under the design.
            </p>
            <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {speedSeo.map((x) => (
                <li key={x.title} className="border-t-2 border-brand-ink pt-6">
                  <h3 className="flex items-center gap-4 text-xl font-semibold">
                    <span aria-hidden="true" className="size-4 shrink-0 rounded-full bg-brand-coral" />
                    {x.title}
                  </h3>
                  <p className="mt-3 text-[17px] sm:text-lg text-brand-muted">{x.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-brand-ink text-brand-paper">
          <div className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 py-16">
            <h2 className={h2}>Shopify Migration, Step by Step</h2>
            <p className="mt-6 max-w-2xl text-[17px] sm:text-lg text-brand-soft">
              Moving from WordPress, WooCommerce or Magento is more than copying products. We plan it first, so launch day is calm.
            </p>
            <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {migrationSteps.map((x, n) => (
                <li key={x.title} className="border-t border-brand-paper/30 pt-6">
                  <span className="text-5xl font-bold text-brand-coral">{n + 1}</span>
                  <h3 className="mt-4 text-xl font-semibold">{x.title}</h3>
                  <p className="mt-3 text-[17px] text-brand-soft">{x.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className={h2}>Hire Shopify Developers</h2>
            <p className="mt-6 max-w-2xl text-[17px] sm:text-lg text-brand-muted">
              Hire a Shopify developer for one project, or for every month. You choose how we work together.
            </p>
            <ul className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
              {engagements.map((e) => (
                <li key={e.title} className="border-t-2 border-brand-ink pt-6">
                  <h3 className="text-xl font-semibold sm:text-[26px] sm:leading-tight">{e.title}</h3>
                  <p className="mt-4 text-[17px] sm:text-lg">{e.text}</p>
                </li>
              ))}
            </ul>
            <a href="#start" className={`${cta} mt-12`}>
              Get a free quote
            </a>
          </div>
        </section>

        <section className="bg-brand-stone">
          <div className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 py-12">
          <h2 className={`${h2} md:mx-auto md:text-center`}>How It Works</h2>
          <ol className="relative mt-10 md:mt-12">
            {steps.map((s, i) => {
              const left = i % 2 === 0;
              const last = i === steps.length - 1;
              return (
                <li
                  key={s.title}
                  className={`relative pl-16 md:w-1/2 ${last ? "" : "pb-5 md:pb-6"} ${
                    left ? "md:mr-auto md:pl-0 md:pr-12" : "md:ml-auto md:pl-12"
                  }`}
                >
                  {!last && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-[23px] top-[24px] h-full w-0.5 bg-brand-ink/25 ${
                        left ? "md:left-auto md:right-0 md:translate-x-1/2" : "md:left-0 md:-translate-x-1/2"
                      }`}
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`grow-on-scroll absolute top-0 z-10 flex size-12 items-center justify-center rounded-full bg-brand-coral text-xl font-bold left-0 ${
                      left ? "md:left-auto md:right-0 md:translate-x-1/2" : "md:-translate-x-1/2"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute top-[23px] hidden h-0.5 w-6 bg-brand-ink/25 md:block ${
                      left ? "right-[24px]" : "left-[24px]"
                    }`}
                  />
                  <div className="rounded-3xl bg-brand-paper p-5 sm:p-6">
                    <h3 className="text-lg font-semibold sm:text-[22px] sm:leading-tight">{s.title}</h3>
                    <p className="mt-1.5 text-base text-brand-muted sm:text-[17px]">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:py-32">
          <div className="lg:sticky lg:top-12 lg:self-start">
            <h2 className={h2}>Got Any Questions?</h2>
            <p className="mt-6 max-w-sm text-[17px] text-brand-muted sm:text-lg">
              Here are straight answers about Shopify development: what it costs, how long it takes and how we work. If yours is not here, send us your question and we will reply with a free quote.
            </p>
          </div>
          <div className="divide-y divide-brand-ink/20 border-y border-brand-ink/20">
            {faqs.map((f) => (
              <details key={f.q} name="faq" className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-3xl transition-transform group-open:rotate-45">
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
                Tell us what you sell and what you need. We will reply with a price and a launch date.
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
              <ShopifyForm />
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
