"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const links = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      id="top"
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4"
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1408px] flex-wrap items-center justify-between rounded-2xl border border-white/10 bg-ink/80 py-2.5 pr-2.5 pl-5 text-white backdrop-blur-xl"
      >
        <Link href="/" aria-label="RD Studio home">
          <Logo />
        </Link>

        <div className="flex items-center">
          <ul className="hidden items-center md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-4 py-2 text-[0.95rem] font-medium text-white/80 transition-colors hover:text-lime"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="ml-2 hidden h-11 items-center rounded-full bg-lime px-5 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-white md:inline-flex"
          >
            Start a project
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-lime md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={cn(
                  "absolute left-0 h-0.5 w-4 bg-current transition-all",
                  open ? "top-[5px] rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-0.5 w-4 bg-current transition-all",
                  open ? "top-[5px] -rotate-45" : "top-2.5",
                )}
              />
            </span>
          </button>
        </div>

        <ul
          id="mobile-menu"
          hidden={!open}
          className="w-full border-t border-white/10 pt-3 pb-2 md:hidden"
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-2 py-3 text-2xl font-semibold tracking-tight hover:text-lime"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
