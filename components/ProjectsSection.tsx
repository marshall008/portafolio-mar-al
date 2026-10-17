import type { ProjectMeta } from "@/lib/content";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import ProjectCard from "./ProjectCard";
import ParallaxItem from "./ParallaxItem";

// Vertical drift per column, and a resting offset so the columns are staggered.
const COLUMN_SPEED = [0, 0.06, -0.04] as const;
const COLUMN_OFFSET = ["", "md:mt-24", "md:mt-12"] as const;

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
    <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-x-3 gap-y-12 md:gap-y-20 px-edge-mobile md:px-edge-desktop">
      {projects.map((project, i) => (
        <ParallaxItem key={project.slug} speed={COLUMN_SPEED[i % 3]} className={COLUMN_OFFSET[i % 3]}>
          <ProjectCard
            project={project}
            locale={locale}
            index={i}
            viewMore={dict.projects.viewMore}
          />
        </ParallaxItem>
      ))}
    </div>
  );
}
