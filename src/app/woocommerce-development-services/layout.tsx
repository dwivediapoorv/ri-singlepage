import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "WooCommerce Development Services & Company | rare Input";
const description =
  "Custom WooCommerce development services from rare Input: new stores, custom plugins and integrations, themes, speed and support. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/woocommerce-development-services" },
  openGraph: { title, description, url: "/woocommerce-development-services", type: "website" },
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
