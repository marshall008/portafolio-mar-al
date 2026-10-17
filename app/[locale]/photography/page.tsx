import type { Metadata } from "next";
import { getAbout, getPhotos } from "@/lib/content";
import { getDictionary } from "@/lib/dictionaries";
import { locales, isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import Header from "@/components/Header";
import PhotoGallery from "@/components/PhotoGallery";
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
  return { title: `${getDictionary(locale).photography.title} — ${getAbout(locale).name}` };
}

export default async function PhotographyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;

  const about = getAbout(locale);
  const photos = getPhotos();
  const dict = getDictionary(locale);

  return (
    <>
      <Header name={about.name} locale={locale} dict={dict} />
      <main className="pt-32 md:pt-44 pb-24 md:pb-32">
        <h1 className="px-edge-mobile md:px-edge-desktop font-display font-black uppercase leading-[0.85] text-[length:clamp(3rem,9vw,8rem)] mb-12 md:mb-16">
          {dict.photography.title}
        </h1>
        {photos.length === 0 ? (
          <p className="px-edge-mobile md:px-edge-desktop font-body text-body-md text-on-surface-variant">
            {dict.photography.empty}
          </p>
        ) : (
          <PhotoGallery photos={photos} labels={dict.photography} />
        )}
      </main>
      <Footer about={about} dict={dict} locale={locale} />
    </>
  );
}
