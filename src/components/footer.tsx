const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/rareinput/" },
  { label: "Instagram", href: "https://www.instagram.com/rareinput.io" },
  { label: "Facebook", href: "https://www.facebook.com/rareinput" },
  { label: "X", href: "https://x.com/rareinput" },
];

export default function Footer() {
  return (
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
  );
}
