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
  if (projects.length === 0) {
    return (
      <p className="px-edge-mobile md:px-edge-desktop font-body text-body-md text-on-surface-variant">
        {dict.projects.empty}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} locale={locale} />
      ))}
    </div>
  );
}
