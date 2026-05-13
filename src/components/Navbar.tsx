"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics" },
  { href: "/facilities", label: "Campus Life" },
  { href: "/gallery", label: "Gallery" },
  { href: "/fees", label: "Fees" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-ink-100">
      <div className="bg-ink-900 text-white text-[12px] font-semibold tracking-wider">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-2.5">
          <span className="hidden sm:inline-flex items-center gap-2 uppercase">
            <span className="inline-block h-1 w-6 bg-accent-400" />
            Today&apos;s Reader… Tomorrow&apos;s Leader
          </span>
          <span className="flex items-center gap-5">
            <a href="tel:8754039345" className="inline-flex items-center gap-1.5 hover:text-accent-300 uppercase">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z"/></svg>
              87540 39345
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 uppercase text-white">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              Tirumalaiyanpatti, Manapparai
            </span>
          </span>
        </div>
      </div>

      <div className="container-page flex items-center justify-between gap-6 py-2 flex-nowrap">
        <Link href="/" className="flex items-center shrink-0" aria-label="Chellammal Matric Higher Secondary School">
          <Image
            src="/logo.avif"
            alt="Chellammal Matric Higher Secondary School"
            width={120}
            height={120}
            priority
            className="h-20 w-20 md:h-24 md:w-24 object-contain -my-3"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 flex-nowrap whitespace-nowrap">
          {navLinks.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative px-4 py-2 text-[15px] font-medium transition-colors ${
                  active ? "text-brand-700" : "text-ink-700 hover:text-brand-700"
                }`}
              >
                {l.label}
                {active && (
                  <span className="absolute left-4 right-4 -bottom-0.5 h-0.5 bg-accent-500" />
                )}
              </Link>
            );
          })}
          <Link
            href="/admissions"
            className="ml-3 inline-flex items-center gap-2 rounded-full bg-accent-500 text-ink-900 text-[14px] font-semibold px-5 py-2.5 hover:bg-accent-400"
          >
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-ink-900/40 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ink-900" />
            </span>
            Admissions Open
          </Link>
        </nav>

        <button
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
          className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-ink-200 text-ink-700"
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          )}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-ink-100 bg-white">
          <div className="container-page py-3 flex flex-col gap-1">
            {navLinks.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`px-3 py-2.5 rounded-md text-sm font-medium ${
                    active ? "text-brand-700 bg-brand-50" : "text-ink-700 hover:bg-ink-50"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
            <Link
              href="/admissions"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent-500 text-ink-900 text-sm font-semibold px-4 py-2.5"
            >
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-ink-900/40 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ink-900" />
              </span>
              Admissions Open
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
