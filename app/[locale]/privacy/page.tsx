import type { Metadata } from "next";
import Link from "next/link";
import { getAbout } from "@/lib/content";
import { getDictionary } from "@/lib/dictionaries";
import { locales, isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import Header from "@/components/Header";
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
  const dict = getDictionary(locale);
  return { title: dict.privacy.title };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const about = getAbout(locale);
  const dict = getDictionary(locale);
  const p = dict.privacy;

  return (
    <>
      <Header name={about.name} locale={locale} dict={dict} />
      <main className="pt-32 md:pt-40 pb-24 md:pb-32 px-edge-mobile md:px-edge-desktop max-w-3xl">
        <h1 className="font-display text-5xl md:text-display-lg text-on-surface uppercase leading-[0.9] mb-8">
          {p.title}
        </h1>
        <p className="font-body text-body-md md:text-body-lg text-on-surface-variant mb-12">{p.intro}</p>

        <div className="flex flex-col gap-10">
          <section>
            <h2 className="font-display text-2xl text-on-surface uppercase mb-3">{p.dataHeading}</h2>
            <p className="font-body text-body-md text-on-surface-variant">{p.dataBody}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-on-surface uppercase mb-3">{p.purposeHeading}</h2>
            <p className="font-body text-body-md text-on-surface-variant">{p.purposeBody}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-on-surface uppercase mb-3">{p.recipientsHeading}</h2>
            <p className="font-body text-body-md text-on-surface-variant">{p.recipientsBody}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl text-on-surface uppercase mb-3">{p.rightsHeading}</h2>
            <p className="font-body text-body-md text-on-surface-variant">{p.rightsBody}</p>
          </section>
        </div>

        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-2 mt-16 font-label text-label uppercase text-primary border-b-2 border-primary pb-1 hover:text-on-surface hover:border-on-surface transition-all"
        >
          <ArrowRightIcon className="w-4 h-4 rotate-180" />
          {p.backHome}
        </Link>
      </main>
      <Footer about={about} dict={dict} locale={locale} />
    </>
  );
}
