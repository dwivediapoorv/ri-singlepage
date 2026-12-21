import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Conversion Rate Optimization (CRO) Services | rare Input";
const description =
  "Conversion rate optimization services from rare Input: improve your product pages, checkout and landing pages so more visitors buy. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/conversion-rate-optimization-services" },
  openGraph: { title, description, url: "/conversion-rate-optimization-services", type: "website" },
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
