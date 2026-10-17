import Link from "next/link";
import type { About } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { ArrowRightIcon } from "./Icons";

/** A line whose content slides up from behind a mask. Padding leaves room for accents and cedillas. */
function MaskLine({
  children,
  delay,
  className = "",
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  return (
    <span className="block overflow-hidden pt-[0.1em] pb-[0.16em] -mt-[0.1em] -mb-[0.16em]">
      <span
        className={`block animate-line-up ${className}`}
        style={{ animationDelay: `${delay}s` }}
      >
        {children}
      </span>
    </span>
  );
}

export default function Hero({ about, locale }: { about: About; locale: Locale }) {
  const [first, ...rest] = about.name.split(" ");
  const words = about.taglineLines.join(" ").split(" ");

  return (
    <section className="min-h-[100svh] flex flex-col justify-center px-edge-mobile md:px-edge-desktop pt-28 pb-14">
      <h1 className="font-display font-black uppercase leading-[0.82] text-[length:clamp(4rem,17vw,17rem)]">
        <MaskLine delay={0.05}>{first}</MaskLine>
        <MaskLine delay={0.18} className="text-primary">
          {rest.join(" ")}
        </MaskLine>
      </h1>

      <div className="mt-10 md:mt-14 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <p className="font-display text-3xl md:text-5xl font-bold max-w-2xl leading-[1.05] flex flex-wrap gap-x-[0.25em]">
          {words.map((word, i) => (
            <span key={`${word}-${i}`} className="overflow-hidden pb-[0.12em] -mb-[0.12em]">
              <span
                className="block animate-line-up"
                style={{ animationDelay: `${0.45 + i * 0.09}s` }}
              >
                {word}
              </span>
            </span>
          ))}
        </p>
        <Link
          href={`/${locale}/work`}
          className="group inline-flex items-center justify-between gap-6 bg-primary text-on-primary font-label text-label uppercase py-4 px-7 hover:bg-on-surface transition-colors self-start md:self-auto animate-fade-up"
          style={{ animationDelay: "0.9s" }}
        >
          {about.cta}
          <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
