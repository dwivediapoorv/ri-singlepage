import type { Metadata } from "next";
import Footer from "@/components/footer";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Start a project | rare Input",
  description: "Tell rare Input about your website or app",
};

export default function Contact() {
  return (
    <div className="flex min-h-svh flex-col px-6">
      <main className="mx-auto w-full max-w-xl flex-1 py-16">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Start a project
        </h1>
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
