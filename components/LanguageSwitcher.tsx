"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeNames, type Locale } from "@/lib/i18n";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  function pathForLocale(target: Locale) {
    const segments = pathname.split("/");
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  }

  return (
    <div className="flex items-center gap-1 font-label text-label uppercase">
      {locales.map((l, i) => (
        <span key={l} className="flex items-center">
          <Link
            href={pathForLocale(l)}
            className={
              l === locale
                ? "text-on-surface font-bold"
                : "text-on-surface-variant hover:text-primary transition-colors"
            }
          >
            {localeNames[l]}
          </Link>
          {i < locales.length - 1 && <span className="text-on-surface-variant mx-1.5">/</span>}
        </span>
      ))}
    </div>
  );
}
