import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "About Us | rare Input";
const description = "rare Input builds websites, stores and apps for businesses. Here is the technology our team works with.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/about-us" },
  openGraph: { title, description, url: "/about-us", type: "website" },
  // Hidden from search until the rest of the About page is written.
  robots: { index: false, follow: true },
};

export const viewport: Viewport = { themeColor: "#f6f4f1" };

export default function AboutLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-svh bg-brand-paper font-brand text-brand-ink">
      {children}
    </div>
  );
}
