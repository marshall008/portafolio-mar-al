"use client";

import { useState } from "react";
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

  const menuLabel: Record<Locale, { open: string; close: string }> = {
    ca: { open: "Obrir menú", close: "Tancar menú" },
    es: { open: "Abrir menú", close: "Cerrar menú" },
    en: { open: "Open menu", close: "Close menu" },
  };

  const links = [
    { href: `/${locale}#proyectos`, label: dict.nav.projects },
    { href: `/${locale}#sobre-mi`, label: dict.nav.about },
    { href: `/${locale}#herramientas`, label: dict.nav.tools },
    { href: `/${locale}#contacto`, label: dict.nav.contact },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md">
      <div className="h-20 md:h-24 w-full px-edge-mobile md:px-edge-desktop flex items-center justify-between border-b-4 border-on-surface">
        <a href={`/${locale}`} className="font-display text-lg md:text-xl uppercase tracking-tight">
          {name}
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display text-[16px] uppercase text-on-surface-variant hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <LanguageSwitcher locale={locale} />
        </div>

        <button
          type="button"
          className="md:hidden p-2 -mr-2"
          aria-label={open ? menuLabel[locale].close : menuLabel[locale].open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden bg-surface border-b-4 border-on-surface px-edge-mobile py-6 flex flex-col gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display text-2xl uppercase text-on-surface"
            >
              {link.label}
            </a>
          ))}
          <LanguageSwitcher locale={locale} />
        </nav>
      )}
    </header>
  );
}
