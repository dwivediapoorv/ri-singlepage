import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "ADA Website Compliance Services & WCAG Audits | rare Input";
const description =
  "ADA website compliance services: accessibility audits, WCAG fixes and accessible design so more people can use your site. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/website-accessibility-services" },
  openGraph: { title, description, url: "/website-accessibility-services", type: "website" },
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
