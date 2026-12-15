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

  // Same masonry columns and gutters as the photography gallery.
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-2 md:gap-3 px-edge-mobile md:px-edge-desktop">
      {projects.map((project, i) => (
        <div key={project.slug} className="mb-8 md:mb-10 break-inside-avoid">
          <Reveal delay={(i % 3) * 0.08}>
            <ProjectCard
              project={project}
              locale={locale}
              index={i}
              viewMore={dict.projects.viewMore}
            />
          </Reveal>
        </div>
      ))}
    </div>
  );
}
