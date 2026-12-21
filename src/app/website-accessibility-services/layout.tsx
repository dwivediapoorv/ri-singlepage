import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Website Accessibility Services (ADA & WCAG Fixes) | rare Input";
const description =
  "Website accessibility services from rare Input: audits and fixes so more people can use your website, including ADA and WCAG issues. Get a free quote.";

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
