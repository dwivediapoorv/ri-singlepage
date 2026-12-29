import ShopifyForm from "../shopify-development-services/shopify-form";
import StepTimeline from "../shopify-development-services/step-timeline";

const cta =
  "inline-block rounded-full bg-brand-coral px-8 py-4 text-base font-semibold text-brand-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink";

const h2 = "max-w-3xl text-balance text-[32px] font-bold leading-[1.1] tracking-tight sm:text-[44px]";

const screen = "mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 py-16";

const audiences = [
  "Small businesses that need a website",
  "Companies that want a custom website",
  "Teams that need a web app or portal",
  "Brands with an outdated website",
];

const services = [
  {
    title: "Custom Website Development Services",
    text: "A custom-coded website built around how your business works, with the pages, features and design you need. No template, no builder limits.",
  },
  {
    title: "Small Business Website Development Services",
    text: "A clear, fast website that tells people what you do and makes it easy to call, book or buy. Built to your budget and easy to update.",
  },
  {
    title: "Web Application Development",
    text: "Web apps that do exactly what your business needs, such as booking, dashboards, customer accounts and internal tools. Built from scratch.",
  },
  {
    title: "Web Portal Development",
    text: "Secure customer, student, partner and staff portals where people log in to see their own information and get things done.",
  },
  {
    title: "Website Redesign Services",
    text: "A new design and build for your current website, so it looks right on every screen, loads faster and turns more visitors into enquiries.",
  },
  {
    title: "Website Maintenance Services",
    text: "Updates, fixes, backups and small changes after launch, so your website stays fast, safe and up to date.",
  },
];

const customPoints = [
  {
    title: "Built to your design",
    text: "We design the pages first, then build exactly what you approved. Your website looks like your brand and not like everyone else's.",
  },
  {
    title: "Features that fit your business",
    text: "Quote forms, booking, customer accounts, payments, search, dashboards and connections to the tools you already use.",
  },
  {
    title: "Yours to grow",
    text: "Clean code that a developer can pick up later. You can add pages and features as your business grows, without starting again.",
  },
];

const tech = ["Next.js", "React", "Laravel", "PHP", "WordPress", "TypeScript", "Python", "Tailwind CSS"];

const industries = [
  { title: "Healthcare", text: "Clear service pages, doctor profiles and easy ways to book or call." },
  { title: "Education and training", text: "Course pages, enquiry forms and student portals." },
  { title: "Professional services", text: "A trusted, professional website that brings in enquiries." },
  { title: "Ecommerce and retail", text: "Fast product pages and a simple path to checkout." },
  { title: "Startups and software", text: "A launch website, a web app or a customer dashboard." },
  { title: "Local service businesses", text: "A website that shows up when people near you search." },
];

const reasons = [
  { title: "Free quote first", text: "You know the price before you commit to anything." },
  {
    title: "Built around your design",
    text: "We build what you approved, not a template with your logo on it.",
  },
  {
    title: "One team, start to finish",
    text: "Design, development, launch and care after launch, all with the same people.",
  },
  {
    title: "Plain, clear updates",
    text: "You see progress as we build, in plain words, with no jargon.",
  },
  {
    title: "Care after launch",
    text: "We keep your website updated and running well once it is live.",
  },
  {
    title: "Built to be found",
    text: "Fast pages, clean structure and the SEO basics set up before launch.",
  },
];

const foundations = [
  { title: "Speed", text: "Light pages, optimised images and clean code, so your website loads quickly on phones and laptops." },
  { title: "Mobile first", text: "We design and test every page on phone sizes first, because most of your visitors use one." },
  { title: "SEO basics", text: "Page titles, headings, structured data and a sitemap set up properly, so search engines can read your website." },
  { title: "Security and backups", text: "Secure forms, updated software and regular backups, so a problem never costs you your website." },
];

const costFactors = [
  { title: "Size", text: "How many pages and how much content your website has." },
  { title: "Design", text: "A simple clean design costs less than a fully custom one." },
  { title: "Features", text: "Forms, booking, payments, accounts and connections to other tools." },
  { title: "Type", text: "A business website, a web app and a portal are very different jobs." },
];

const steps = [
  { title: "Talk", text: "You tell us what your website needs to do, who it is for and what you have already." },
  { title: "Quote", text: "We agree the work and send you a free quote and a launch date before you commit." },
  { title: "Build", text: "We design and build your website, show you the progress and test every page." },
  { title: "Launch", text: "We launch your website together, and can look after it once it is live." },
];

const next = [
  "You send us a few details",
  "We reply with a free quote",
  "We agree the work and get started",
];

const faqs = [
  {
    q: "What do website development services include?",
    a: "Custom website development, small business websites, web apps and portals, website redesign and website maintenance. We agree exactly what your project needs before we send the quote.",
  },
  {
    q: "How much does website development cost?",
    a: "It depends on what your website needs: how many pages, how custom the design is, which features you need and whether it is a business website, a web app or a portal. We send a free quote first, so you know the price before you commit.",
  },
  {
    q: "Are your web development services affordable?",
    a: "We keep the price fair by agreeing the scope first, so you only pay for what your website needs. Affordable does not mean a template with your logo on it. Tell us your budget and we will say what fits.",
  },
  {
    q: "What is the difference between custom web development and a website builder?",
    a: "A website builder gives you a ready-made template. Custom web development builds your website around your design and your business, with the features you need and no builder limits. It costs more at the start and gives you more control later.",
  },
  {
    q: "Can you build a website for my small business?",
    a: "Yes. We build clear, fast websites for small businesses, with a design that fits your brand and a way for customers to contact or book you.",
  },
  {
    q: "Can you build a web app or customer portal?",
    a: "Yes. We build web apps and portals from scratch, such as customer accounts, dashboards, booking systems and internal tools. We start by agreeing what each type of user needs to do.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. We give your current website a new design and build, keep the content and pages that work, and improve speed and mobile layout.",
  },
  {
    q: "Do you offer website maintenance services?",
    a: "Yes. We can handle updates, fixes, backups and small changes after launch, on a monthly plan or as one-off jobs. We agree how support works before the project starts.",
  },
  {
    q: "Which technologies do you use?",
    a: "We build with Next.js, React, Laravel, PHP, WordPress, TypeScript and Python. We pick the one that fits your project and your team, and we tell you why.",
  },
  {
    q: "Do you work with businesses in the USA?",
    a: "Yes. We build websites for businesses across the USA. We work online, and we agree how we keep in touch before the project starts.",
  },
  {
    q: "Will my website rank on Google?",
    a: "No one can promise rankings, and we will not. We build the foundations that help: fast pages, clean structure, proper titles and headings, and a sitemap. Ranking also depends on your content and competition.",
  },
  {
    q: "Who owns the website?",
    a: "You do. The website, your content and your customer details belong to you.",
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
        "Custom website development services: small business websites, custom web development, web apps and portals, website redesign and website maintenance.",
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
              Custom Website Development Services for Your Business.
            </h1>
            <p className="mt-6 max-w-xl text-[17px] sm:text-lg">
              rare Input is a website development company. Our website development services cover custom web development, small business websites, web apps and portals, and redesigns. You get a free quote first.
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

        <section className="bg-brand-stone">
          <div className={screen}>
            <h2 className={h2}>Our Website Development Services</h2>
            <p className="mt-6 max-w-2xl text-[17px] sm:text-lg text-brand-muted">
              Whether you need a simple business website or a full web app, we design it, build it and look after it.
            </p>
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

        <section className="bg-brand-ink text-brand-paper">
          <div className={screen}>
            <h2 className={h2}>Custom Web Development Services</h2>
            <p className="mt-6 max-w-2xl text-[17px] sm:text-lg text-brand-soft">
              A custom web development company builds your website from scratch, around your design and your business. You are not limited by a template or a website builder. Here is what custom website development gets you.
            </p>
            <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
              {customPoints.map((x) => (
                <li key={x.title} className="border-t border-brand-paper/30 pt-6">
                  <h3 className="text-xl font-semibold sm:text-[26px] sm:leading-tight">{x.title}</h3>
                  <p className="mt-3 text-[17px] text-brand-soft sm:text-lg">{x.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <p className="text-base font-semibold uppercase tracking-wide text-brand-soft">
                We build with
              </p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {tech.map((t) => (
                  <li key={t} className="rounded-full border border-brand-paper/30 px-5 py-2.5 text-base font-semibold">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-brand-paper">
          <div className={screen}>
            <h2 className={h2}>Website Development for Your Industry</h2>
            <p className="mt-6 max-w-2xl text-[17px] sm:text-lg text-brand-muted">
              We build websites for businesses across the USA. Each industry needs something different from its website, so we start with what your customers need.
            </p>
            <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {industries.map((x) => (
                <li key={x.title} className="border-t-2 border-brand-ink pt-6">
                  <h3 className="text-xl font-semibold">{x.title}</h3>
                  <p className="mt-3 text-[17px] text-brand-muted sm:text-lg">{x.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-brand-stone">
          <div className={screen}>
            <h2 className={h2}>Why Choose Our Website Development Company</h2>
            <p className="mt-6 max-w-2xl text-[17px] sm:text-lg text-brand-muted">
              Good website development is clear decisions, plain communication and care for the details. That is how we work.
            </p>
            <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {reasons.map((r) => (
                <li key={r.title} className="border-t-2 border-brand-ink pt-6">
                  <h3 className="flex items-center gap-4 text-xl font-semibold">
                    <span aria-hidden="true" className="size-4 shrink-0 rounded-full bg-brand-coral" />
                    {r.title}
                  </h3>
                  <p className="mt-3 text-[17px] text-brand-muted sm:text-lg">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-brand-paper">
          <div className={screen}>
            <h2 className={h2}>A Website Built to Be Fast and Easy to Find</h2>
            <p className="mt-6 max-w-2xl text-[17px] sm:text-lg text-brand-muted">
              A professional website development company does more than the design. We build the foundations that help your website load fast, work on every phone and get found.
            </p>
            <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {foundations.map((x) => (
                <li key={x.title} className="border-t-2 border-brand-ink pt-6">
                  <h3 className="flex items-center gap-4 text-xl font-semibold">
                    <span aria-hidden="true" className="size-4 shrink-0 rounded-full bg-brand-coral" />
                    {x.title}
                  </h3>
                  <p className="mt-3 text-[17px] text-brand-muted sm:text-lg">{x.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-brand-stone">
          <div className={screen}>
            <h2 className={`${h2} md:mx-auto md:text-center`}>How It Works</h2>
            <StepTimeline steps={steps} tone="light" id="how-step" />
          </div>
        </section>

        <section className="bg-brand-ink text-brand-paper">
          <div className={screen}>
            <h2 className={h2}>How Much Does Website Development Cost?</h2>
            <p className="mt-6 max-w-2xl text-[17px] sm:text-lg text-brand-soft">
              Every website is different, so the price is too. Four things set it. Tell us about yours and you get a free quote, so you know the price before you commit.
            </p>
            <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {costFactors.map((x, n) => (
                <li key={x.title} className="border-t border-brand-paper/30 pt-6">
                  <span className="text-4xl font-bold text-brand-coral">{n + 1}</span>
                  <h3 className="mt-2 text-xl font-semibold">{x.title}</h3>
                  <p className="mt-3 text-[17px] text-brand-soft">{x.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-2xl text-[17px] text-brand-soft sm:text-lg">
              Looking for affordable web development services? Tell us your budget and we will say what fits, so you only pay for what your website needs.
            </p>
            <div>
              <a href="#start" className={`${cta} mt-6`}>
                Get a free quote
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:py-32">
          <div className="lg:sticky lg:top-12 lg:self-start">
            <h2 className={h2}>Got Any Questions?</h2>
            <p className="mt-6 max-w-sm text-[17px] text-brand-muted sm:text-lg">
              Here are straight answers about website development services: what they cost, how long they take and how we work. If yours is not here, send us your question and we will reply with a free quote.
            </p>
          </div>
          <div className="divide-y divide-brand-ink/20 border-y border-brand-ink/20">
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
        © 2026 rare Input
      </footer>
    </>
  );
}
