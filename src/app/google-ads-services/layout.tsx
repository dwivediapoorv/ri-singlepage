import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Google Ads Management Services & Agency | rare Input";
const description =
  "Google Ads management services for Search and Shopping campaigns. We set up, manage and improve your account. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/google-ads-services" },
  openGraph: { title, description, url: "/google-ads-services", type: "website" },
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
