import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "Content and Blog Writing Services | rare Input";
const description =
  "Content and blog writing services from rare Input: blog posts, product descriptions and website copy. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rareinput.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: "/content-and-blog-writing-services" },
  openGraph: { title, description, url: "/content-and-blog-writing-services", type: "website" },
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
