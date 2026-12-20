"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const EMAIL = "ahmed.messaad@outlook.com";

const LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/publications", label: "Publications" },
];

export default function SiteHeader() {
  const path = usePathname() || "/";
  const isActive = (href: string) => path === href || path.startsWith(href + "/");

  return (
    <header className="sh">
      <Link href="/" className="sh-brand" aria-label="Ahmed Messaad, home">
        Ahmed Messaad
      </Link>
      <nav className="sh-nav" aria-label="Site">
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={isActive(l.href) ? "page" : undefined}
          >
            {l.label}
          </Link>
        ))}
        <a href={`mailto:${EMAIL}`}>Contact</a>
      </nav>
    </header>
  );
}
