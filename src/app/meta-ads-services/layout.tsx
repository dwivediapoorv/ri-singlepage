import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Facebook Ads Agency & Meta Ads Agency | rare Input";
const description =
  "Facebook ads agency for ecommerce and growing brands: Facebook and Instagram campaigns set up and managed. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/meta-ads-services" },
  openGraph: { title, description, url: "/meta-ads-services", type: "website" },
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
