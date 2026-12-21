import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "AI Automation Services & AI Agents | rare Input";
const description =
  "AI automation services from rare Input: workflow automation, AI agents and chatbots for your business. Get a free quote.";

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
