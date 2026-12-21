import Link from "next/link";
import { PolicyPage, Section } from "../policy-shared";

export default function PrivacyPolicy() {
  return (
    <PolicyPage
      title="Privacy Policy"
      updated="21 December 2026"
      intro="This policy explains what we collect when you use the rare Input website, why we collect it and what we do with it. We have kept it short and plain."
    >
      <Section title="Who we are">
        <p>
          rare Input is a web and app development agency based in Noida, Uttar Pradesh, India. In this policy, “we”, “us” and “our” mean rare Input, and “you” means anyone who visits this website.
        </p>
      </Section>

      <Section title="What we collect">
        <p>When you send us an enquiry through a form on this website, we collect:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>your name and email address;</li>
          <li>your phone number, if you give it (it is optional on our contact page);</li>
          <li>the details you write about your project or business;</li>
          <li>which page of our website you sent the form from.</li>
        </ul>
        <p>
          Like most websites, our hosting provider may also log basic technical information about each visit, such as your IP address, browser type and the pages requested. We use this to keep the website running and secure.
        </p>
      </Section>

      <Section title="How we use it">
        <ul className="list-disc space-y-2 pl-6">
          <li>To reply to your enquiry and send you a quote.</li>
          <li>To discuss and carry out work if you decide to hire us.</li>
          <li>To keep records of enquiries and our business.</li>
          <li>To keep the website secure and stop spam.</li>
        </ul>
        <p>We do not sell your details, and we do not use them to send you marketing emails you have not asked for.</p>
      </Section>

      <Section title="Who we share it with">
        <p>We use a few service providers to run the website and handle your enquiry. They process your details on our behalf:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Vercel, which hosts this website;</li>
          <li>Google, whose Sheets we use to keep a record of enquiries;</li>
          <li>Resend, which delivers the email notification of your enquiry to us.</li>
        </ul>
        <p>We may also share details where the law requires it. Some of these providers may store data outside India.</p>
      </Section>

      <Section title="Cookies and tracking">
        <p>
          At the moment, this website does not use analytics or advertising cookies. If we add them in the future, we will update this page and ask for your consent where the law requires it.
        </p>
      </Section>

      <Section title="How long we keep it">
        <p>
          We keep your enquiry for as long as we need it to reply, to carry out any work we agree, and to keep our business records. After that, we delete it or remove your personal details.
        </p>
      </Section>

      <Section title="Your choices">
        <p>
          You can ask us to show you the details we hold about you, correct them, or delete them. Send your request through our{" "}
          <Link href="/contact" className="font-semibold text-brand-ink underline underline-offset-4">
            contact page
          </Link>{" "}
          and we will reply as soon as we can.
        </p>
      </Section>

      <Section title="Children">
        <p>This website is for businesses and is not meant for people under 18. We do not knowingly collect details from children.</p>
      </Section>

      <Section title="Changes to this policy">
        <p>If we change this policy, we will post the new version here and update the date at the top.</p>
      </Section>

      <Section title="Contact us">
        <p>
          For any question about this policy or your details, write to us through our{" "}
          <Link href="/contact" className="font-semibold text-brand-ink underline underline-offset-4">
            contact page
          </Link>
          .
        </p>
      </Section>
    </PolicyPage>
  );
}
