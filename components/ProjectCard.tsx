import Image from "next/image";
import Link from "next/link";
import type { ProjectMeta } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

const ASPECTS = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]"] as const;

export default function ProjectCard({
  project,
  locale,
  index,
  viewMore,
}: {
  project: ProjectMeta;
  locale: Locale;
  index: number;
  viewMore: string;
}) {
  // Transparent PNG covers (logos/crests) are dark artwork that would vanish
  // on the black page, so they sit on a light tile and are never cropped.
  const isPng = project.coverImage.toLowerCase().endsWith(".png");

  return (
    <Link
      href={`/${locale}/proyectos/${project.slug}`}
      data-cursor={viewMore}
      className="group block"
    >
      <div className="mb-2 flex items-center justify-between gap-3 font-label text-[11px] uppercase">
        <span className="truncate text-on-surface">
          <span className="text-primary">↓</span> [ <strong>{project.title}</strong>
          {project.category && (
            <span className="text-on-surface-variant"> | {project.category}</span>
          )}{" "}
          ]
        </span>
        <span className="shrink-0 text-on-surface-variant opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          [ {viewMore} ]
        </span>
      </div>

      <div className="glow-ring rounded-2xl">
      <div
        data-glow
        className={`relative w-full overflow-hidden rounded-2xl ${ASPECTS[index % ASPECTS.length]} ${
          isPng ? "bg-[#efece9]" : "bg-surface-container"
        }`}
      >
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          className={`transition-all duration-700 ease-out group-hover:scale-105 ${
            isPng ? "object-contain p-[14%]" : "object-cover"
          } ${project.previewImage ? "group-hover:opacity-0" : ""}`}
          sizes="(min-width: 768px) 33vw, 100vw"
        />
        {project.previewImage && (
          <Image
            src={project.previewImage}
            alt=""
            fill
            className="object-cover scale-110 opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100"
            sizes="(min-width: 768px) 33vw, 100vw"
          />
        )}
      </div>
      </div>
    </Link>
  );
}
