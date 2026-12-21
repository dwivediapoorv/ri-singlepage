import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Hire WordPress Developers (Full-Time, Part-Time or On-Demand) | rare Input";
const description =
  "Hire WordPress developers and experts from rare Input. Full-time, part-time or on-demand, for custom themes, plugins, speed, security and support. Start within a week.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/hire-wordpress-developers" },
  openGraph: { title, description, url: "/hire-wordpress-developers", type: "website" },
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
