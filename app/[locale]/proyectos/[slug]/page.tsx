import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjectSlugs, getAbout } from "@/lib/content";
import { getDictionary } from "@/lib/dictionaries";
import { locales, isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRightIcon } from "@/components/Icons";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getProjectSlugs(locale).map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const project = await getProjectBySlug(locale, slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const project = await getProjectBySlug(locale, slug);
  if (!project) notFound();

  const about = getAbout(locale);
  const dict = getDictionary(locale);

  return (
    <>
      <Header name={about.name} locale={locale} dict={dict} />
      <main className="pt-20 md:pt-24">
        <section className="w-full px-edge-mobile md:px-edge-desktop py-16 md:py-24 bg-surface-bright">
          <Link
            href={`/${locale}#proyectos`}
            className="inline-flex items-center gap-2 font-label text-label uppercase text-on-surface-variant hover:text-primary transition-colors mb-10"
          >
            <ArrowRightIcon className="w-4 h-4 rotate-180" />
            {dict.projects.backToProjects}
          </Link>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="border border-on-surface px-3 py-1 font-label text-[11px] uppercase text-on-surface"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-display text-5xl md:text-display-lg text-on-surface uppercase leading-[0.9] mb-8">
            {project.title}
          </h1>

          <div className="flex flex-wrap gap-x-12 gap-y-2 font-label text-label text-on-surface-variant uppercase mb-12">
            {project.client && (
              <span>
                {dict.projects.client}: {project.client}
              </span>
            )}
            <span>
              {dict.projects.year}: {project.year}
            </span>
          </div>
        </section>

        <div className="w-full aspect-[4/3] md:aspect-[21/9] relative bg-surface-container">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-contain p-10 md:p-16"
            sizes="100vw"
            priority
          />
        </div>

        <section className="w-full px-edge-mobile md:px-edge-desktop py-16 md:py-24 max-w-3xl">
          <div
            className="prose prose-lg max-w-none prose-headings:font-display prose-headings:uppercase prose-p:font-body prose-p:text-on-surface-variant prose-a:text-primary"
            dangerouslySetInnerHTML={{ __html: project.contentHtml }}
          />
        </section>

        {project.gallery.length > 0 && (
          <section className="w-full px-edge-mobile md:px-edge-desktop pb-24 md:pb-32">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-gutter">
              {project.gallery.map((image, i) => (
                <figure
                  key={image.src}
                  className={i % 5 === 0 ? "md:col-span-2" : undefined}
                >
                  <div className="relative w-full aspect-[16/10] bg-surface-container overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.caption ?? project.title}
                      fill
                      className="object-contain p-6 md:p-8"
                      sizes={i % 5 === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                    />
                  </div>
                  {image.caption && (
                    <figcaption className="mt-3 font-label text-label text-on-surface-variant uppercase">
                      {image.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer about={about} dict={dict} locale={locale} />
    </>
  );
}
