import Link from "next/link";

import { navLinks, socialLinks } from "@/lib/site";

import { Container } from "./ui/container";

export const Footer = () => {
  const year = new Date().getUTCFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="flex flex-col gap-8 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">
            Ankit&nbsp;Singh
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Software Engineer — Frontend-Focused Full-Stack
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-2">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
      </Container>

      <Container className="border-t border-border py-6">
        <p className="text-center text-xs text-muted-foreground">
          &copy; {year} Ankit Singh. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};
