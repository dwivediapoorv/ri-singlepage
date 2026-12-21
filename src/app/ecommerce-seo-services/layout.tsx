import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Ecommerce SEO Services | rare Input";
const description =
  "Ecommerce SEO services from rare Input: product pages, category pages, site structure and technical fixes for online stores. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/ecommerce-seo-services" },
  openGraph: { title, description, url: "/ecommerce-seo-services", type: "website" },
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
