import type { Metadata } from "next";
import Link from "next/link";
import { getAbout, getTools } from "@/lib/content";
import { getDictionary } from "@/lib/dictionaries";
import { locales, isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import Header from "@/components/Header";
import ToolsTicker from "@/components/ToolsTicker";
import PillarRotator from "@/components/PillarRotator";
import Footer from "@/components/Footer";
import { ArrowRightIcon } from "@/components/Icons";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const about = getAbout(locale);
  return { title: `${getDictionary(locale).about.title} — ${about.name}`, description: about.bio };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;

  const about = getAbout(locale);
  const tools = getTools(locale);
  const dict = getDictionary(locale);

  return (
    <>
      <Header name={about.name} locale={locale} dict={dict} />
      <main>
        <section className="px-edge-mobile md:px-edge-desktop pt-32 md:pt-44 pb-20 md:pb-28">
          <h1 className="font-display font-black uppercase leading-[0.85] text-[length:clamp(3rem,9vw,8rem)] mb-10 md:mb-14">
            {dict.about.title}
          </h1>
          <p className="font-label text-label uppercase text-primary mb-6">
            {about.role} — {about.location}
          </p>
          <p className="font-display text-2xl md:text-4xl font-bold leading-[1.15] max-w-4xl">
            {about.bio}
          </p>
        </section>

        <section className="px-edge-mobile md:px-edge-desktop py-20 md:py-28 border-t border-white/10">
          <PillarRotator lead={about.pillarsLead} words={about.pillars.map((p) => p.title)} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-gutter mt-14 md:mt-20">
            {about.pillars.map((pillar, i) => (
              <div key={pillar.title} className="border-t border-white/20 pt-5">
                <p className="font-label text-label text-primary mb-3">0{i + 1}</p>
                <h2 className="font-display font-black uppercase text-2xl mb-3">{pillar.title}</h2>
                <p className="font-body text-body-md text-on-surface-variant">{pillar.body}</p>
              </div>
            ))}
          </div>
        </section>

        <ToolsTicker tools={tools} dict={dict} />

        <section className="px-edge-mobile md:px-edge-desktop py-20 md:py-32">
          <Link
            href={`/${locale}/contact`}
            className="group block font-display font-black uppercase leading-[0.85] text-[length:clamp(3rem,11vw,11rem)] hover:text-primary transition-colors"
          >
            {dict.contact.heading1} {dict.contact.heading2}
            <ArrowRightIcon className="inline-block ml-4 w-[0.6em] h-[0.6em] align-baseline group-hover:translate-x-3 transition-transform" />
          </Link>
        </section>
      </main>
      <Footer about={about} dict={dict} locale={locale} />
    </>
  );
}
