"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, CloseIcon } from "./Icons";
import LanguageSwitcher from "./LanguageSwitcher";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

export default function Header({
  name,
  locale,
  dict,
}: {
  name: string;
  locale: Locale;
  dict: Dictionary;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const base = `/${locale}`;

  const links = [
    { href: base, label: dict.nav.home, active: pathname === base },
    {
      href: `${base}/work`,
      label: dict.nav.work,
      active: pathname.startsWith(`${base}/work`) || pathname.startsWith(`${base}/proyectos`),
    },
    {
      href: `${base}/photography`,
      label: dict.nav.photography,
      active: pathname.startsWith(`${base}/photography`),
    },
    { href: `${base}/about`, label: dict.nav.about, active: pathname.startsWith(`${base}/about`) },
    { href: `${base}/contact`, label: dict.nav.contact, active: pathname.startsWith(`${base}/contact`) },
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pointer-events-none">
        <div className="relative flex items-center justify-between px-edge-mobile md:px-edge-desktop pt-5">
          <Link
            href={base}
            aria-label={name}
            onClick={() => setOpen(false)}
            className="pointer-events-auto font-display text-2xl font-black leading-none"
          >
            MG<span className="text-primary">.</span>
          </Link>

          <nav className="pointer-events-auto hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 rounded-full border border-white/10 bg-black/80 px-2 py-1.5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-5 py-2 font-label text-label uppercase transition-colors ${
                  link.active
                    ? "bg-primary text-on-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="pointer-events-auto hidden md:block">
            <LanguageSwitcher locale={locale} />
          </div>

          <button
            type="button"
            className="pointer-events-auto md:hidden p-2 -mr-2"
            aria-label={open ? dict.nav.close : dict.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
          </button>
        </div>
      </header>

      {open && (
        <div className="md:hidden fixed inset-0 z-40 bg-surface px-edge-mobile pt-28 pb-10 flex flex-col justify-between">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`font-display text-5xl font-black uppercase ${
                  link.active ? "text-primary" : "text-on-surface"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher locale={locale} />
        </div>
      )}
    </>
  );
}
