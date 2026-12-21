import Link from "next/link";
import { PolicyPage, Section } from "../policy-shared";

export default function Terms() {
  return (
    <PolicyPage
      title="Terms of Use"
      updated="21 December 2026"
      intro="By using the rare Input website, you agree to these terms. If you do not agree, please do not use the website."
    >
      <Section title="About this website">
        <p>
          This website is run by rare Input, a web and app development agency based in Noida, Uttar Pradesh, India. It tells you about our services and lets you ask us for a quote.
        </p>
      </Section>

      <Section title="Using the website">
        <p>
          You may use the website for lawful purposes only. Please do not try to break, overload or misuse it, send spam through our forms, or send us details that are false or belong to someone else.
        </p>
      </Section>

      <Section title="Information on the website">
        <p>
          We try to keep the information here accurate, but it is general information about our services, not a promise of any result. For example, we cannot guarantee a position in search results or a number of sales.
        </p>
      </Section>

      <Section title="Quotes and projects">
        <p>
          A quote we send you is an estimate for the work described in it. It is not a contract. We start work only once you and we have agreed the scope, price and terms in writing, and those written terms apply to the project.
        </p>
      </Section>

      <Section title="Our content">
        <p>
          The text, design, logo and other content on this website belong to rare Input. Please do not copy or reuse them without our permission. Work we build for you is covered by the agreement we make for your project.
        </p>
      </Section>

      <Section title="Our responsibility">
        <p>
          We provide the website as it is. To the extent the law allows, we are not responsible for any loss that comes from using it or relying on it. Nothing in these terms limits any right you have that the law does not allow us to limit.
        </p>
      </Section>

      <Section title="Your details">
        <p>
          How we handle the details you send us is explained in our{" "}
          <Link href="/privacy-policy" className="font-semibold text-brand-ink underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <Section title="Governing law">
        <p>
          These terms are governed by the laws of India. Any dispute about them will be dealt with by the courts in Noida, Uttar Pradesh.
        </p>
      </Section>

      <Section title="Changes">
        <p>We may update these terms from time to time. The date at the top shows when they last changed.</p>
      </Section>

      <Section title="Contact us">
        <p>
          For any question about these terms, write to us through our{" "}
          <Link href="/contact" className="font-semibold text-brand-ink underline underline-offset-4">
            contact page
          </Link>
          .
        </p>
      </Section>
    </PolicyPage>
  );
}
