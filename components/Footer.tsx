import Link from "next/link";
import type { About } from "@/lib/content";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import LocalTime from "./LocalTime";

export default function Footer({
  about,
  dict,
  locale,
}: {
  about: About;
  dict: Dictionary;
  locale: Locale;
}) {
  const year = new Date().getFullYear();
  const social = [
    { label: "Instagram", href: about.social.instagram },
    { label: "Behance", href: about.social.behance },
    { label: "LinkedIn", href: about.social.linkedin },
  ].filter((s) => s.href);

  return (
    <footer className="w-full border-t border-white/10 py-14 md:py-20 px-edge-mobile md:px-edge-desktop">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-7">
          <h2 className="font-display font-black text-4xl md:text-6xl uppercase leading-none mb-6">
            {dict.footer.heading}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">{dict.footer.tagline}</p>
          <p className="mt-6 inline-flex items-center gap-3 font-label text-label uppercase text-on-surface">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
            </span>
            {dict.footer.available}
          </p>
          <a
            href={`mailto:${about.email}`}
            className="mt-6 inline-block font-display text-xl md:text-3xl font-bold text-primary hover:text-on-surface transition-colors break-all"
          >
            {about.email}
          </a>
        </div>
        <div className="md:col-span-5 flex flex-col md:items-end gap-4">
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label text-on-surface-variant hover:text-primary transition-colors uppercase"
            >
              {s.label}
            </a>
          ))}
          <Link
            href={`/${locale}/privacy`}
            className="mt-6 font-label text-label text-on-surface-variant hover:text-primary transition-colors uppercase"
          >
            {dict.privacy.title}
          </Link>
          <LocalTime locale={locale} label={`${about.location.split(" / ")[0]} ·`} />
          <div className="font-label text-label text-outline uppercase">
            © {year} {about.name}
          </div>
        </div>
      </div>
    </footer>
  );
}
