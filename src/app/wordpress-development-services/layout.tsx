import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "WordPress Development Services & Company | rare Input";
const description =
  "Custom WordPress development services from rare Input: custom themes, custom plugins, speed, security and maintenance. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/wordpress-development-services" },
  openGraph: { title, description, url: "/wordpress-development-services", type: "website" },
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
