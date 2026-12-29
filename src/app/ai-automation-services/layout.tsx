import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "AI Automation Services & Agency | rare Input";
const description =
  "AI automation services: workflow automation, AI agents and chatbots built around how your business works. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/ai-automation-services" },
  openGraph: { title, description, url: "/ai-automation-services", type: "website" },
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
