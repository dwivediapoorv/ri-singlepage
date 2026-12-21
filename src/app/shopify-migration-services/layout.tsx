import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Shopify Migration Services (WooCommerce, Magento & Custom) | rare Input";
const description =
  "Shopify migration services from rare Input: move your store from WooCommerce, Magento or a custom-built site to Shopify. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/shopify-migration-services" },
  openGraph: { title, description, url: "/shopify-migration-services", type: "website" },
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
