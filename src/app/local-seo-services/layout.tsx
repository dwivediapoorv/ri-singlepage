import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Local SEO Services for Small Business | rare Input";
const description =
  "Local SEO services for small business: Google Business Profile, local listings and landing pages that help nearby customers find you.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/local-seo-services" },
  openGraph: { title, description, url: "/local-seo-services", type: "website" },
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
