import ShopifyForm from "./shopify-form";

const cta =
  "inline-block rounded-full bg-brand-coral px-8 py-4 text-base font-semibold text-brand-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink";

const offers = [
  {
    title: "A store ready to sell",
    text: "Products, collections, payments, shipping, tax and your domain, all set up and tested before launch.",
  },
  {
    title: "A custom theme",
    text: "A design made for your brand. It looks right on a phone, loads fast and is easy for you to edit.",
  },
  {
    title: "Features you need",
    text: "Filters, menus, bundles, upsells, wishlists and the apps your store depends on, working together.",
  },
  {
    title: "Faster and easier to find",
    text: "We tune speed and search so more people find your store and more of them buy.",
  },
];

const steps = [
  { title: "Talk", text: "You tell us about your products and your customers." },
  { title: "Design", text: "We show you how the store will look and feel." },
  { title: "Build", text: "We build it on Shopify and test every page." },
  { title: "Launch", text: "We go live together, and stay close for what comes next." },
];

export default function ShopifyLanding() {
  return (
    <>
      <main>
        <section className="mx-auto max-w-6xl px-6 pb-24 pt-20 sm:pt-28 lg:pb-32">
          <p className="text-base font-semibold uppercase tracking-wide text-brand-muted">
            Shopify development
          </p>
          <h1 className="mt-6 max-w-4xl text-balance text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-[96px]">
            Shopify stores built to sell.
          </h1>
          <p className="mt-8 max-w-xl text-xl">
            We build beautiful Shopify stores for businesses, from first idea to launch day.
          </p>
          <a href="#start" className={`${cta} mt-10`}>
            Start a project
          </a>
        </section>

        <section className="bg-brand-stone/0 pb-24 lg:pb-32">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="max-w-2xl text-balance text-4xl font-bold tracking-tight sm:text-[56px] sm:leading-[1.05]">
              What you get
            </h2>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2">
              {offers.map((o) => (
                <li key={o.title} className="rounded-[28px] bg-brand-stone p-8 sm:p-10">
                  <h3 className="text-2xl font-bold sm:text-[32px] sm:leading-tight">{o.title}</h3>
                  <p className="mt-4 text-xl text-brand-muted">{o.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-brand-ink py-24 text-brand-paper lg:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="max-w-2xl text-balance text-4xl font-bold tracking-tight sm:text-[56px] sm:leading-[1.05]">
              How it works
            </h2>
            <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className="rounded-[28px] bg-brand-panel p-8">
                  <span aria-hidden="true" className="text-6xl font-bold text-brand-coral">
                    {i + 1}
                  </span>
                  <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
                  <p className="mt-3 text-xl text-brand-soft">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-12 text-xl text-brand-soft">We are a Shopify Partner.</p>
          </div>
        </section>

        <section id="start" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
            <div>
              <h2 className="text-balance text-4xl font-bold tracking-tight sm:text-[56px] sm:leading-[1.05]">
                Tell us about your store.
              </h2>
              <p className="mt-6 max-w-md text-xl text-brand-muted">
                Share a few words about what you sell. We will reply with next steps.
              </p>
            </div>
            <div className="rounded-[28px] bg-brand-stone p-8 sm:p-10">
              <ShopifyForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="px-6 pb-10 text-center text-base text-brand-muted">
        © 2026 rare Input · Noida, India
      </footer>
    </>
  );
}
