import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: "Shopify Development Services & Company | rare Input" },
  description:
    "Custom Shopify development services: store design, theme and app development, Shopify Plus and migration. Hire Shopify developers. Get a free quote.",
  alternates: { canonical: "/shopify-development-services" },
  openGraph: {
    title: "Shopify Development Services & Company | rare Input",
    description:
      "Custom Shopify development services: store design, theme and app development, Shopify Plus and migration.",
    url: "/shopify-development-services",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#f6f4f1" };

export default function ShopifyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-svh bg-brand-paper font-brand text-brand-ink">
      {children}
    </div>
  );
}
