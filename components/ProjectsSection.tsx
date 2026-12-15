import type { ProjectMeta } from "@/lib/content";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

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

  // One even grid, read left to right in the order given.
  return (
    <ul className="grid grid-cols-1 gap-3 px-edge-mobile sm:grid-cols-2 md:gap-4 md:px-edge-desktop lg:grid-cols-3">
      {projects.map((project, i) => (
        <li key={project.slug}>
          <Reveal delay={(i % 3) * 0.08}>
            <ProjectCard project={project} locale={locale} viewMore={dict.projects.viewMore} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
