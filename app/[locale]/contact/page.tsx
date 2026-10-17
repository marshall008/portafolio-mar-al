import type { Metadata } from "next";
import { getAbout } from "@/lib/content";
import { getDictionary } from "@/lib/dictionaries";
import { locales, isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import Header from "@/components/Header";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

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
  return { title: `${getDictionary(locale).nav.contact} — ${getAbout(locale).name}` };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;

  const about = getAbout(locale);
  const dict = getDictionary(locale);

  return (
    <>
      <Header name={about.name} locale={locale} dict={dict} />
      <main>
        <ContactSection about={about} dict={dict} locale={locale} />
      </main>
      <Footer about={about} dict={dict} locale={locale} />
    </>
  );
}
