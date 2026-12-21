import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Meta Ads Services (Facebook & Instagram Ads) | rare Input";
const description =
  "Meta ads services from rare Input: Facebook and Instagram ads set up and managed for your business. Get a free quote.";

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
