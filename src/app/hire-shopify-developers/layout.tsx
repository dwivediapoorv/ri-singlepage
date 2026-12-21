import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Hire Shopify Developers (Full-Time, Part-Time or On-Demand) | rare Input";
const description =
  "Hire Shopify developers and experts from rare Input, a Shopify agency. Full-time, part-time or on-demand, for themes, apps, Shopify Plus and support. Start within a week.";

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
