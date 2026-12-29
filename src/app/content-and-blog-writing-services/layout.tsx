import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";

const title = "SEO Content Writing & Blog Writing Services | rare Input";
const description =
  "SEO content writing services: blog posts, product descriptions and website copy written in your brand voice. Get a free quote.";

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
