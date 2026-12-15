import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjectSlugs, getAbout } from "@/lib/content";
import { getSocialPosts } from "@/lib/social";
import { getPalette } from "@/lib/palettes";
import { getDictionary } from "@/lib/dictionaries";
import { locales, isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRightIcon } from "@/components/Icons";
import TagChips from "@/components/TagChips";
import ProjectImpact from "@/components/ProjectImpact";
import PaletteSwatches from "@/components/PaletteSwatches";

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

const isPng = (src: string) => src.toLowerCase().endsWith(".png");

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
      <main>
        <section className="w-full px-edge-mobile md:px-edge-desktop pt-32 md:pt-44 pb-12 md:pb-16">
          <Link
            href={`/${locale}/work`}
            className="inline-flex items-center gap-2 font-label text-label uppercase text-on-surface-variant hover:text-primary transition-colors mb-10"
          >
            <ArrowRightIcon className="w-4 h-4 rotate-180" />
            {dict.projects.backToProjects}
          </Link>

          <TagChips tags={project.tags} />

          <h1 className="font-display font-black uppercase leading-[0.85] text-[length:clamp(3rem,10vw,9rem)] mb-8">
            {project.title}
          </h1>

          <div className="flex flex-wrap gap-x-12 gap-y-2 font-label text-label text-on-surface-variant uppercase">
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

        {project.video ? (
          <div className="w-full px-edge-mobile md:px-edge-desktop">
            <video
              src={project.video.src}
              poster={project.video.poster}
              className="w-full h-auto rounded-2xl bg-surface-container"
              controls
              muted
              loop
              autoPlay
              playsInline
              preload="metadata"
            />
          </div>
        ) : (
          <div
            className={`w-full aspect-[4/3] md:aspect-[21/9] relative ${
              isPng(project.coverImage) ? "bg-[#efece9]" : "bg-surface-container"
            }`}
          >
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              className="object-contain p-10 md:p-16"
              sizes="100vw"
              priority
            />
          </div>
        )}

        <ProjectImpact posts={getSocialPosts(slug)} locale={locale} dict={dict} />
        <PaletteSwatches colors={getPalette(slug)} label={dict.projects.palette} />

        {project.contentHtml.trim() && (
          <section className="w-full px-edge-mobile md:px-edge-desktop py-16 md:py-24 max-w-3xl">
            <div
              className="prose prose-lg prose-invert max-w-none prose-headings:font-display prose-headings:font-black prose-headings:uppercase prose-p:font-body prose-p:text-on-surface-variant prose-a:text-primary"
              dangerouslySetInnerHTML={{ __html: project.contentHtml }}
            />
          </section>
        )}

        {project.gallery.length > 0 && (
          <section className="w-full px-edge-mobile md:px-edge-desktop pt-12 md:pt-20 pb-24 md:pb-32">
            <div className="columns-1 md:columns-2 gap-4 md:gap-6">
              {project.gallery.map((image) => (
                <figure key={image.src} className="break-inside-avoid mb-4 md:mb-6">
                  <div className={isPng(image.src) ? "bg-[#efece9] p-8 md:p-12" : undefined}>
                    <Image
                      src={image.src}
                      alt={image.caption ?? project.title}
                      width={0}
                      height={0}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="w-full h-auto"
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
