import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Start a project | rare Input",
  description: "Tell rare Input about your website or app",
};

export default function Contact() {
  return (
    <main className="mx-auto min-h-svh w-full max-w-xl px-6 py-10">
      <Link href="/" className="inline-block py-2 text-sm opacity-60 hover:opacity-100">
        ← Back
      </Link>
      <h1 className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl">
        Start a project
      </h1>
      <ContactForm />
    </main>
  );
}
