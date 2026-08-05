"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { navLinks, resumeHref } from "@/lib/site";
import { cn } from "@/lib/utils";

import { Button } from "./ui/button";
import { Container } from "./ui/container";

export const MobileNavigation = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-surface-subtle"
      >
        {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
      </button>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="fixed inset-0 top-16 z-50 border-t border-border bg-background"
        >
          <div className="container-page flex h-full flex-col gap-2 overflow-y-auto py-6">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-4 py-3 text-lg font-medium text-foreground transition-colors hover:bg-surface-subtle"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-3 border-t border-border pt-6">
              <Button href={resumeHref} external className="w-full">
                View Resume
              </Button>
            </div>
          </div>
        </nav>
      ) : null}
    </div>
  );
};

export const Header = () => {
  return (
    <header className="sticky top-0 z-[100] border-b border-border bg-background/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-sm font-bold text-accent-foreground"
          >
            AS
          </span>
          <span className="hidden sm:inline">Ankit&nbsp;Singh</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            href={resumeHref}
            external
            variant="secondary"
            className="px-4 py-2 text-sm"
          >
            Resume
          </Button>
        </div>

        <MobileNavigation />
      </Container>
    </header>
  );
};
