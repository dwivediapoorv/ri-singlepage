import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Technical SEO Services | rare Input";
const description =
  "Technical SEO services from rare Input: audits and fixes for crawling, indexing, site structure and speed. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/technical-seo-services" },
  openGraph: { title, description, url: "/technical-seo-services", type: "website" },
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
