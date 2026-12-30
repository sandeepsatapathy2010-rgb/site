"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, profile } from "@/lib/profile";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-line bg-ink/85 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center border border-lime/70 font-display text-sm font-bold tracking-tight text-lime">
            {profile.initials}
          </span>
          <span className="hidden sm:block">
            <span className="block font-display text-sm font-semibold tracking-tight">
              {profile.name}
            </span>
            <span className="block font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
              Cloud Operations
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-mono text-[0.68rem] uppercase tracking-[0.2em] transition-colors ${
                  active ? "text-lime" : "text-muted hover:text-bone"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={`mailto:${profile.email}`}
            className="btn-primary !min-h-10 !px-4"
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          className="grid h-10 min-w-[4.5rem] place-items-center border border-line px-3 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-lime md:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>

      {open ? (
        <div className="border-t border-line bg-ink px-5 py-6 md:hidden">
          <div className="flex flex-col gap-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-display text-2xl tracking-tight"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="btn-primary mt-2 w-fit"
              onClick={() => setOpen(false)}
            >
              Contact
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
