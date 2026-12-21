import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Privacy Policy | rare Input";
const description = "How rare Input collects, uses and protects the details you send us through our website forms.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: { title, description, url: "/privacy-policy", type: "website" },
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
