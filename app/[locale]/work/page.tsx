import type { Metadata } from "next";
import { getAbout, getProjects } from "@/lib/content";
import { getDictionary } from "@/lib/dictionaries";
import { locales, isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import Header from "@/components/Header";
import ProjectsSection from "@/components/ProjectsSection";
import WorkIndex from "@/components/WorkIndex";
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

        <WorkIndex
          projects={projects}
          locale={locale}
          labels={{
            view: dict.work.view,
            grid: dict.work.viewGrid,
            list: dict.work.viewList,
            viewMore: dict.projects.viewMore,
          }}
          grid={<ProjectsSection projects={projects} locale={locale} dict={dict} />}
        />
      </main>
      <Footer about={about} dict={dict} locale={locale} />
    </>
  );
}
