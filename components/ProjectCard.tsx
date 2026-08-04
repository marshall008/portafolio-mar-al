import Image from "next/image";
import Link from "next/link";
import type { ProjectMeta } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { ArrowRightIcon } from "./Icons";

export default function ProjectCard({
  project,
  locale,
}: {
  project: ProjectMeta;
  locale: Locale;
}) {
  const isPng = project.coverImage.toLowerCase().endsWith(".png");

  return (
    <Link href={`/${locale}/proyectos/${project.slug}`} className="group block">
      <div
        className={`relative w-full aspect-[4/5] overflow-hidden bg-surface-container ${
          isPng ? "shadow-[0_8px_24px_-8px_rgba(28,27,27,0.35)]" : ""
        }`}
      >
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          className={
            isPng
              ? "object-contain p-6 md:p-8"
              : "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          }
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
        />
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <h3 className="font-display text-base md:text-lg text-on-surface uppercase group-hover:text-primary transition-colors truncate">
          {project.title}
        </h3>
        <ArrowRightIcon className="w-3.5 h-3.5 text-on-surface-variant shrink-0 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-primary transition-all duration-300" />
      </div>
    </Link>
  );
}
