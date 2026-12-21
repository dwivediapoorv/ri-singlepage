import Image from "next/image";
import ShopifyForm from "./shopify-form";

const cta =
  "inline-block rounded-full bg-brand-coral px-8 py-4 text-base font-semibold text-brand-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink";

const h2 = "max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-[56px] sm:leading-[1.05]";

const audiences = [
  "Launching your first store",
  "Redesigning your current store",
  "Moving to Shopify from another platform",
  "Fixing speed, search or checkout problems",
];

const offers = [
  {
    title: "A store ready to sell",
    text: "Products, collections, payments, shipping, tax and your domain, all set up and tested before launch.",
  },
  {
    title: "A theme made for your brand",
    text: "Custom design that looks right on a phone, loads fast and is easy for you to edit yourself.",
  },
  {
    title: "The features you need",
    text: "Filters, menus, bundles, upsells, wishlists and the apps your store depends on, working together.",
  },
  {
    title: "Easier to find",
    text: "Speed and search groundwork built in from day one, so people can find your products.",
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

const faqs = [
  {
    q: "How much does it cost?",
    a: "It depends on what your store needs. Tell us about it and we will send a free quote, so you know the price before you commit.",
  },
  {
    q: "How long does it take?",
    a: "It depends on the project. You get a launch date with your quote. One recent store went live in 30 days.",
  },
  {
    q: "Can you move my store from another platform?",
    a: "Yes. We move your products and pages to Shopify and set up your store so you can sell from day one.",
  },
  {
    q: "Who owns the store?",
    a: "You do. The store, your content and your customer details belong to you.",
  },
  {
    q: "What happens after launch?",
    a: "We stay close. You can ask us for fixes, updates and new features whenever you need them.",
  },
];

export default function ShopifyLanding() {
  return (
    <>
      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-16 sm:pt-24 lg:grid-cols-[1.25fr_1fr] lg:pb-32">
          <div>
            <p className="text-base font-semibold uppercase tracking-wide text-brand-muted">
              Shopify development
            </p>
            <h1 className="mt-6 text-balance text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-[88px]">
              Shopify stores built to sell.
            </h1>
            <p className="mt-8 max-w-xl text-xl">
              A new store, a redesign or a move to Shopify. We build it, and you get a free quote first.
            </p>
            <a href="#start" className={`${cta} mt-10`}>
              Get a free quote
            </a>
            <ul className="mt-14 flex flex-wrap gap-3">
              {audiences.map((a) => (
                <li key={a} className="rounded-full bg-brand-stone px-5 py-2.5 text-base font-semibold">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[460px]">
            <div aria-hidden="true" className="absolute inset-[6%] rounded-full bg-brand-coral" />
            <Image
              src="/c3-store.jpg"
              alt="A Shopify store we built, shown on a phone"
              width={600}
              height={900}
              priority
              className="absolute left-1/2 top-[3%] w-[50%] -translate-x-1/2 rotate-[4deg] rounded-[28px] border-[6px] border-brand-ink"
            />
          </div>
        </section>

        <section className="pb-24 lg:pb-32">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className={h2}>What you get</h2>
            <ul className="mt-12 border-b border-brand-ink/20">
              {offers.map((o) => (
                <li
                  key={o.title}
                  className="grid gap-3 border-t border-brand-ink/20 py-8 md:grid-cols-[1fr_1.1fr] md:gap-12"
                >
                  <h3 className="flex items-center gap-4 text-2xl font-bold sm:text-[32px] sm:leading-tight">
                    <span aria-hidden="true" className="size-4 shrink-0 rounded-full bg-brand-coral" />
                    {o.title}
                  </h3>
                  <p className="text-xl text-brand-muted">{o.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-brand-ink py-24 text-brand-paper lg:py-32">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="text-base font-semibold uppercase tracking-wide text-brand-soft">
                Our work
              </p>
              <h2 className={`${h2} mt-6`}>A store made for a small-batch care brand.</h2>
              <p className="mt-8 max-w-xl text-xl text-brand-soft">
                Clean &amp; Conscious Care makes handmade personal care products. We built its custom Shopify theme to the founder&rsquo;s brief and set up 31 products. The store went live in 30 days.
              </p>
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-[520px]">
              <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-brand-coral" />
              <Image
                src="/c3-store.jpg"
                alt="The Clean & Conscious Care home page on a phone, with a photo of handmade soap bars and hair oil"
                width={600}
                height={900}
                className="absolute left-[4%] top-[6%] w-[44%] -rotate-[4deg] rounded-[28px] border-[6px] border-brand-ink"
              />
              <Image
                src="/c3-collection.jpg"
                alt="The Clean & Conscious Care hair care collection on a phone, showing hair oil and shampoo bar products"
                width={600}
                height={900}
                className="absolute bottom-[2%] right-[4%] w-[44%] rotate-[4deg] rounded-[28px] border-[6px] border-brand-ink"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
          <h2 className={h2}>How it works</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-brand-ink pt-6">
                <span
                  aria-hidden="true"
                  className="flex size-14 items-center justify-center rounded-full bg-brand-coral text-2xl font-bold"
                >
                  {i + 1}
                </span>
                <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 text-xl text-brand-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 text-xl font-semibold">We are a Shopify Partner.</p>
        </section>

        <section className="mx-auto max-w-3xl px-6 pb-24 lg:pb-32">
          <h2 className={h2}>Questions</h2>
          <div className="mt-12 divide-y divide-brand-ink/20 border-y border-brand-ink/20">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-2xl font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-3xl transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-xl text-brand-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="start" className="border-y border-brand-ink/10 bg-brand-stone py-24 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-24">
            <div>
              <h2 className={h2}>Get your free quote.</h2>
              <p className="mt-6 max-w-md text-xl text-brand-muted">
                Tell us what you sell and what you need. We will reply with a price and a launch date.
              </p>
              <ol className="mt-12 space-y-6">
                {next.map((n, i) => (
                  <li key={n} className="flex items-center gap-5 text-xl font-semibold">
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
        © 2026 rare Input · Noida, India
      </footer>
    </>
  );
}
