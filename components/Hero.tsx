import Link from "next/link";
import type { About } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { ArrowRightIcon } from "./Icons";

export default function Hero({ about, locale }: { about: About; locale: Locale }) {
  const [first, ...rest] = about.name.split(" ");

  return (
    <section className="min-h-[100svh] flex flex-col justify-center px-edge-mobile md:px-edge-desktop pt-28 pb-14">
      <h1 className="font-display font-black uppercase leading-[0.82] text-[length:clamp(4rem,17vw,17rem)] animate-fade-up">
        <span className="block">{first}</span>
        <span className="block text-primary">{rest.join(" ")}</span>
      </h1>

      <div
        className="mt-10 md:mt-14 flex flex-col md:flex-row md:items-end md:justify-between gap-8 animate-fade-up"
        style={{ animationDelay: "0.25s" }}
      >
        <p className="font-display text-3xl md:text-5xl font-bold max-w-2xl leading-[1.05]">
          {about.taglineLines.join(" ")}
        </p>
        <Link
          href={`/${locale}/work`}
          className="group inline-flex items-center justify-between gap-6 bg-primary text-on-primary font-label text-label uppercase py-4 px-7 hover:bg-on-surface transition-colors self-start md:self-auto"
        >
          {about.cta}
          <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
