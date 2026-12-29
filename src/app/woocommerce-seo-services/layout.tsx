import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "WooCommerce SEO Services & Agency | rare Input";
const description =
  "WooCommerce SEO services for product pages, categories, store structure and technical fixes. Get a clear plan and a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/woocommerce-seo-services" },
  openGraph: { title, description, url: "/woocommerce-seo-services", type: "website" },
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
