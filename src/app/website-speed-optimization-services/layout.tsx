import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Website Speed Optimization Services | rare Input";
const description =
  "Website speed optimization services from rare Input: speed audits and fixes for Shopify, WordPress and WooCommerce sites. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/website-speed-optimization-services" },
  openGraph: { title, description, url: "/website-speed-optimization-services", type: "website" },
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
