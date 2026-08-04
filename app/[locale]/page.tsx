import { getAbout, getTools, getProjects } from "@/lib/content";
import { getDictionary } from "@/lib/dictionaries";
import { locales, isLocale, defaultLocale, type Locale } from "@/lib/i18n";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ToolsTicker from "@/components/ToolsTicker";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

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
  const tools = getTools(locale);
  const projects = getProjects(locale);
  const dict = getDictionary(locale);

  return (
    <>
      <Header name={about.name} locale={locale} dict={dict} />
      <main>
        <Hero about={about} />
        <ToolsTicker tools={tools} dict={dict} />
        <ProjectsSection projects={projects} locale={locale} dict={dict} />
        <ContactSection about={about} dict={dict} locale={locale} />
      </main>
      <Footer about={about} dict={dict} locale={locale} />
    </>
  );
}
