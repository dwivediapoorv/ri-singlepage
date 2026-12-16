import Link from "next/link";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/rareinput/" },
  { label: "Instagram", href: "https://www.instagram.com/rareinput.io" },
  { label: "Facebook", href: "https://www.facebook.com/rareinput" },
  { label: "X", href: "https://x.com/rareinput" },
];

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col px-6">
      <main className="flex flex-1 flex-col items-center justify-center gap-10 py-16">
        <h1 className="max-w-4xl text-balance text-center text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
          We build beautiful websites and apps for businesses
        </h1>
        <Link
          href="/contact"
          className="rounded-full bg-paper px-8 py-4 text-base font-semibold text-ink transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
        >
          Start a project
        </Link>
      </main>
      <footer className="pb-8">
        <ul className="flex justify-center gap-4 text-sm">
          {socials.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-2 py-3 opacity-60 transition-opacity hover:opacity-100 focus-visible:opacity-100"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
