import Link from "next/link";
import type { About } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { ArrowRightIcon } from "./Icons";
import HeroLogo from "./HeroLogo";
import Magnetic from "./Magnetic";

/**
 * A line whose content slides up from behind a mask. The generous bottom
 * padding keeps descenders and the cedilla of "Marçal" from being clipped, and
 * the matching negative margin keeps the lines tightly stacked.
 */
function MaskLine({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <span className="block overflow-hidden pt-[0.06em] pb-[0.2em] -mt-[0.06em] -mb-[0.2em]">
      <span className="block animate-line-up" style={{ animationDelay: `${delay}s` }}>
        {children}
      </span>
    </span>
  );
}

export default function Hero({ about, locale }: { about: About; locale: Locale }) {
  const [first, ...rest] = about.name.split(" ");
  const words = about.taglineLines.join(" ").split(" ");

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden flex flex-col justify-end px-edge-mobile md:px-edge-desktop pt-32 pb-12 md:pb-16">
      {/* Ambient glow: slow-drifting colour behind everything. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <span
          className="glow-orb glow-orb--a"
          style={{ width: "58vw", height: "58vw", top: "-14vw", right: "-12vw", "--orb": "var(--glow-1)" } as React.CSSProperties}
        />
        <span
          className="glow-orb glow-orb--b"
          style={{ width: "46vw", height: "46vw", bottom: "-16vw", left: "-10vw", "--orb": "var(--glow-3)", opacity: 0.3 } as React.CSSProperties}
        />
        <span
          className="glow-orb glow-orb--a"
          style={{ width: "28vw", height: "28vw", top: "32%", left: "38%", "--orb": "var(--glow-2)", opacity: 0.12 } as React.CSSProperties}
        />
      </div>

      {/* The monogram, tilting toward the pointer. */}
      <HeroLogo className="absolute -z-0 right-edge-mobile md:right-[7vw] top-[17svh] md:top-1/2 md:-translate-y-[60%] h-[28svh] md:h-[52svh] aspect-[833/1152] animate-fade-up" />

      <div className="relative z-10">
        <p
          className="mb-6 md:mb-8 inline-flex items-center gap-3 font-label text-label uppercase text-on-surface-variant animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          {about.role}
          <span className="hidden sm:inline text-outline">— {about.location}</span>
        </p>

        <h1 className="font-display font-bold leading-[0.95] text-[length:clamp(3.6rem,17vw,17rem)]">
          <MaskLine delay={0.05}>{first}</MaskLine>
          <MaskLine delay={0.18}>
            <span className="glow-gradient-text">{rest.join(" ")}</span>
          </MaskLine>
        </h1>

        <div className="mt-12 md:mt-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <p className="font-display text-3xl md:text-5xl font-bold max-w-2xl leading-[1.05] flex flex-wrap gap-x-[0.25em]">
            {words.map((word, i) => (
              <span key={`${word}-${i}`} className="overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <span
                  className="block animate-line-up"
                  style={{ animationDelay: `${0.45 + i * 0.09}s` }}
                >
                  {word}
                </span>
              </span>
            ))}
          </p>
          <Magnetic className="self-start md:self-auto">
          <span
            className="glow-ring glow-ring--always inline-flex rounded-full animate-fade-up"
            style={{ animationDelay: "0.9s" }}
          >
            <Link
              href={`/${locale}/work`}
              className="group inline-flex items-center justify-between gap-6 rounded-full bg-primary text-on-primary font-label text-label uppercase py-4 px-8 hover:bg-secondary transition-colors"
            >
              {about.cta}
              <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </span>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
