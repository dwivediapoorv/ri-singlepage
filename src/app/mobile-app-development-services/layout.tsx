import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Mobile App Development Services (Flutter) | rare Input";
const description =
  "Mobile app development services from rare Input: Flutter apps for iOS and Android, built from your idea and kept up to date. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/mobile-app-development-services" },
  openGraph: { title, description, url: "/mobile-app-development-services", type: "website" },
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
