import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Terms of Use | rare Input";
const description = "The terms for using the rare Input website and for the quotes you request through it.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/terms" },
  openGraph: { title, description, url: "/terms", type: "website" },
};

export const viewport: Viewport = { themeColor: "#f6f4f1" };

export default function PolicyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-svh bg-brand-paper font-brand text-brand-ink">
      {children}
    </div>
  );
}
