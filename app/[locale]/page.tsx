import Link from "next/link";
import Image from "next/image";
import { getAbout, getPhotos, getProjects } from "@/lib/content";
import { getDictionary } from "@/lib/dictionaries";
import { locales, isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ScrollIntro from "@/components/ScrollIntro";
import ProjectsSection from "@/components/ProjectsSection";
import StudioSections from "@/components/StudioSections";
import ClientsSection from "@/components/ClientsSection";
import Footer from "@/components/Footer";
import { ArrowRightIcon } from "@/components/Icons";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;

  const about = getAbout(locale);
  const projects = getProjects(locale).slice(0, 6);
  const photos = getPhotos().slice(0, 3);
  const dict = getDictionary(locale);

  return (
    <>
      <Header name={about.name} locale={locale} dict={dict} />
      <main>
        <ScrollIntro hint={dict.home.scrollHint}>
          <Hero about={about} locale={locale} />
        </ScrollIntro>

        <section className="pb-24 md:pb-32">
          <div className="flex items-end justify-between px-edge-mobile md:px-edge-desktop mb-8 md:mb-12">
            <h2 className="font-display font-black uppercase text-4xl md:text-6xl leading-none">
              {dict.home.featured}
            </h2>
            <Link
              href={`/${locale}/work`}
              className="hidden md:inline-flex items-center gap-2 font-label text-label uppercase text-on-surface-variant hover:text-primary transition-colors"
            >
              {dict.home.viewAll}
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
          <ProjectsSection projects={projects} locale={locale} dict={dict} />
          <div className="md:hidden px-edge-mobile mt-8">
            <Link
              href={`/${locale}/work`}
              className="inline-flex items-center gap-2 font-label text-label uppercase text-primary"
            >
              {dict.home.viewAll}
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <StudioSections dict={dict} locale={locale} />

        <ClientsSection dict={dict} />

        {photos.length > 0 && (
          <section className="pb-24 md:pb-32">
            <div className="flex items-end justify-between px-edge-mobile md:px-edge-desktop mb-8 md:mb-12">
              <h2 className="font-display font-black uppercase text-4xl md:text-6xl leading-none">
                {dict.photography.title}
              </h2>
              <Link
                href={`/${locale}/photography`}
                className="hidden md:inline-flex items-center gap-2 font-label text-label uppercase text-on-surface-variant hover:text-primary transition-colors"
              >
                {dict.home.viewPhotos}
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
            <Link
              href={`/${locale}/photography`}
              className="grid grid-cols-1 sm:grid-cols-3 gap-2 md:gap-3 px-edge-mobile md:px-edge-desktop"
            >
              {photos.map((photo, i) => (
                <div key={photo.src} className="group relative aspect-[4/3] overflow-hidden bg-surface-container">
                  <Image
                    src={photo.src}
                    alt={`${dict.photography.title} ${i + 1}`}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              ))}
            </Link>
            <div className="md:hidden px-edge-mobile mt-6">
              <Link
                href={`/${locale}/photography`}
                className="inline-flex items-center gap-2 font-label text-label uppercase text-primary"
              >
                {dict.home.viewPhotos}
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
          </section>
        )}

        <section className="px-edge-mobile md:px-edge-desktop pb-24 md:pb-36">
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
