"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "@/components/Logo";
import SectionTag from "@/components/SectionTag";
import { waLink, GENERAL_ENQUIRY_MESSAGE } from "@/lib/whatsapp";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/tours", label: "Tours" },
  { href: "/stay", label: "Stay" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/" onClick={() => setOpen(false)} aria-label="Cape Wonderland Tours home">
            <Logo />
          </Link>
          <SectionTag n="5.1" className="!mr-0" />
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition hover:text-brand-accent ${
                isActive(link.href) ? "text-brand-accent" : "text-neutral-700"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={waLink(GENERAL_ENQUIRY_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-brand-honey px-5 py-2.5 text-sm font-bold text-brand-dark transition hover:bg-brand-honey-dark"
          >
            Book on WhatsApp
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-black/10 md:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-black/5 bg-white px-4 py-3 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-neutral-700 transition hover:bg-brand-sand"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={waLink(GENERAL_ENQUIRY_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-full bg-brand-honey px-6 py-3 text-center text-sm font-bold text-brand-dark"
          >
            Book on WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
