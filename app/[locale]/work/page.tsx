import type { Metadata } from "next";
import { getAbout, getProjects } from "@/lib/content";
import { getDictionary } from "@/lib/dictionaries";
import { locales, isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import { WORK_SECTIONS } from "@/lib/constants";
import Header from "@/components/Header";
import ProjectsSection from "@/components/ProjectsSection";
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
  const dict = getDictionary(locale);
  return { title: `${dict.work.title} — ${getAbout(locale).name}` };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;

  const about = getAbout(locale);
  const projects = getProjects(locale);
  const dict = getDictionary(locale);

  return (
    <>
      <Header name={about.name} locale={locale} dict={dict} />
      <main className="pt-32 md:pt-44 pb-24 md:pb-32">
        <h1 className="px-edge-mobile md:px-edge-desktop font-display font-black uppercase leading-[0.85] text-[length:clamp(3rem,9vw,8rem)] mb-12 md:mb-16">
          {dict.work.title}
        </h1>

        <nav
          aria-label={dict.work.title}
          className="px-edge-mobile md:px-edge-desktop mb-16 md:mb-24 flex flex-wrap gap-2"
        >
          {WORK_SECTIONS.map((key) => (
            <a
              key={key}
              href={`#${key}`}
              className="border border-white/20 px-4 py-2 font-label text-[11px] uppercase text-on-surface hover:bg-primary hover:text-on-primary hover:border-primary transition-colors"
            >
              {dict.work.sections[key]}{" "}
              <span className="text-on-surface-variant">
                ({projects.filter((p) => p.section === key).length})
              </span>
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-24 md:gap-40">
          {WORK_SECTIONS.map((key, i) => {
            const group = projects.filter((p) => p.section === key);
            return (
              <section key={key} id={key} className="scroll-mt-28">
                <h2 className="px-edge-mobile md:px-edge-desktop mb-8 md:mb-12 flex items-baseline gap-4 border-b border-white/15 pb-4 font-display font-black uppercase leading-[0.9] text-[length:clamp(2rem,5vw,4.5rem)]">
                  <span className="font-label text-[11px] font-normal text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {dict.work.sections[key]}
                </h2>
                {group.length > 0 ? (
                  <ProjectsSection projects={group} locale={locale} dict={dict} />
                ) : (
                  <p className="px-edge-mobile md:px-edge-desktop font-label text-[11px] uppercase text-on-surface-variant">
                    {dict.work.soon}
                  </p>
                )}
              </section>
            );
          })}
        </div>
      </main>
      <Footer about={about} dict={dict} locale={locale} />
    </>
  );
}
