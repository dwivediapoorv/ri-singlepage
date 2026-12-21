import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

export const metadata: Metadata = {
  title: "Shopify development | rare Input",
  description: "Shopify stores built to sell. From first idea to launch day.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f6f4f1" };

export default function ShopifyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-svh bg-brand-paper font-brand text-brand-ink">
      {children}
    </div>
  );
}
