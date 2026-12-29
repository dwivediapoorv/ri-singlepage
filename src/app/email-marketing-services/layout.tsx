import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Email Marketing Agency for Ecommerce | rare Input";
const description =
  "Email marketing agency for ecommerce: campaigns, welcome emails and abandoned-cart emails set up and managed. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/email-marketing-services" },
  openGraph: { title, description, url: "/email-marketing-services", type: "website" },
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
