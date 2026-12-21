import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "On-Page SEO Services | rare Input";
const description =
  "On-page SEO services from rare Input: titles, descriptions, headings, content and internal links. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/on-page-seo-services" },
  openGraph: { title, description, url: "/on-page-seo-services", type: "website" },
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
