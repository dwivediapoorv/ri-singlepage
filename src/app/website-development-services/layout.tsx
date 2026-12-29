import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Custom Website Development Services & Company | rare Input";
const description =
  "Custom website development services from rare Input: small business websites, custom web development, web apps, portals and redesign. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/website-development-services" },
  openGraph: { title, description, url: "/website-development-services", type: "website" },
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
