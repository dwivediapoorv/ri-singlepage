import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Shopify SEO Services & Agency | rare Input";
const description =
  "Shopify SEO services for product pages, collections, store structure and technical fixes. Work with a Shopify SEO agency. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/shopify-seo-services" },
  openGraph: { title, description, url: "/shopify-seo-services", type: "website" },
};

export const viewport: Viewport = { themeColor: "#f6f4f1" };

export default function PageLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-svh bg-brand-paper font-brand text-brand-ink">
      {children}
    </div>
  );
}
