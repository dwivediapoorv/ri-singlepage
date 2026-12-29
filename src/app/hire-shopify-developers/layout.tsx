import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Hire Shopify Developers: Full-Time or Hourly | rare Input";
const description =
  "Hire Shopify developers from a Shopify Partner agency: full-time, part-time or by the hour. Start within a week. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/hire-shopify-developers" },
  openGraph: { title, description, url: "/hire-shopify-developers", type: "website" },
};

export const viewport: Viewport = { themeColor: "#f6f4f1" };

export default function HireLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-svh bg-brand-paper font-brand text-brand-ink">
      {children}
    </div>
  );
}
