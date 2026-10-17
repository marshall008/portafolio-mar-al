import Image from "next/image";
import Link from "next/link";
import type { ProjectMeta } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export default function ProjectCard({
  project,
  locale,
}: {
  project: ProjectMeta;
  locale: Locale;
}) {
  // Transparent PNG covers (logos/crests) are dark artwork that would vanish
  // on the black page, so they sit on a light tile and are never cropped.
  const isPng = project.coverImage.toLowerCase().endsWith(".png");

  return (
    <Link
      href={`/${locale}/proyectos/${project.slug}`}
      className={`group relative block aspect-square overflow-hidden ${
        isPng ? "bg-[#efece9]" : "bg-surface-container"
      }`}
    >
      <Image
        src={project.coverImage}
        alt={project.title}
        fill
        className={`transition-transform duration-700 ease-out group-hover:scale-105 ${
          isPng ? "object-contain p-[14%]" : "object-cover"
        }`}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500" />
      <span className="absolute left-5 bottom-5 md:left-7 md:bottom-7 font-display text-2xl md:text-3xl font-black uppercase text-primary md:opacity-0 md:translate-y-3 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-500">
        {project.title}
      </span>
    </Link>
  );
}
