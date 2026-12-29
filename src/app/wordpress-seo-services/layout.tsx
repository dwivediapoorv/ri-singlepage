import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "WordPress SEO Services & Company | rare Input";
const description =
  "WordPress SEO services: technical fixes, page improvements and content for WordPress websites. Clear plan and a free quote first.";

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
