"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, CloseIcon } from "./Icons";
import LanguageSwitcher from "./LanguageSwitcher";
import LogoMark from "./LogoMark";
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
      <Link
        href={base}
        aria-label={name}
        onClick={() => setOpen(false)}
        data-logo-target
        className="fixed left-edge-mobile md:left-edge-desktop top-4 z-50 block h-10 w-auto transition-transform duration-300 hover:scale-110"
      >
        <LogoMark variant="color" className="h-10 w-auto drop-shadow-[0_0_14px_rgba(238,124,127,0.45)]" />
      </Link>

      <nav data-intro-hide className="hidden md:flex fixed left-1/2 top-4 z-50 -translate-x-1/2 items-center gap-1 rounded-full glass px-2 py-1.5">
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

      <div data-intro-hide className="hidden md:block fixed right-edge-desktop top-6 z-50 text-white mix-blend-difference">
        <LanguageSwitcher locale={locale} />
      </div>

      <button
        type="button"
        data-intro-hide
        className="md:hidden fixed right-3 top-4 z-50 p-2 text-white mix-blend-difference"
        aria-label={open ? dict.nav.close : dict.nav.menu}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <CloseIcon className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
      </button>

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
