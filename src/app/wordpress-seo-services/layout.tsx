import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "WordPress SEO Services | rare Input";
const description =
  "WordPress SEO services from rare Input: technical fixes, page improvements and content for WordPress websites. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/wordpress-seo-services" },
  openGraph: { title, description, url: "/wordpress-seo-services", type: "website" },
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
