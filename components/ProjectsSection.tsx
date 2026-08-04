import type { ProjectMeta } from "@/lib/content";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection({
  projects,
  locale,
  dict,
}: {
  projects: ProjectMeta[];
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section id="proyectos" className="w-full px-edge-mobile md:px-edge-desktop py-24 md:py-40 bg-surface">
      <h2 className="font-display text-5xl md:text-display-xl text-on-surface uppercase leading-none mb-16 md:mb-20">
        {dict.projects.heading1}
        <br />
        {dict.projects.heading2}
      </h2>

      {projects.length === 0 ? (
        <p className="font-body text-body-md text-on-surface-variant">{dict.projects.empty}</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} />
          ))}
        </div>
      )}
    </section>
  );
}
