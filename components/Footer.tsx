import Link from "next/link";
import type { About } from "@/lib/content";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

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
    <footer className="w-full bg-inverse-surface py-16 md:py-24 px-edge-mobile md:px-edge-desktop">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="md:col-span-6">
          <h2 className="font-display text-4xl md:text-6xl text-inverse-on-surface leading-none mb-6 md:mb-12 uppercase">
            {dict.footer.heading}
          </h2>
          <p className="font-body text-body-md text-surface-dim max-w-md">{dict.footer.tagline}</p>
          <a
            href={`mailto:${about.email}`}
            className="mt-6 md:mt-8 inline-block font-body text-body-md md:text-body-lg text-inverse-on-surface hover:text-primary-dim transition-colors"
          >
            {about.email}
          </a>
        </div>
        <div className="md:col-span-6 flex flex-col md:items-end gap-4 mt-8 md:mt-0">
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label text-surface-dim hover:text-primary-dim transition-colors uppercase"
            >
              {s.label}
            </a>
          ))}
          <Link
            href={`/${locale}/privacy`}
            className="mt-8 md:mt-12 font-label text-label text-surface-dim hover:text-primary-dim transition-colors uppercase"
          >
            {dict.privacy.title}
          </Link>
          <div className="font-label text-label text-surface-dim/60 uppercase">
            © {year} {about.name}
          </div>
        </div>
      </div>
    </footer>
  );
}
