import Image from "next/image";
import Link from "next/link";
import type { ProjectMeta } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { ArrowRightIcon } from "./Icons";

export default function ProjectCard({
  project,
  locale,
  viewMore,
}: {
  project: ProjectMeta;
  locale: Locale;
  viewMore: string;
}) {
  // Transparent PNG covers (logos/crests) are dark artwork that would vanish
  // on the black page, so they sit on a light tile and are never cropped.
  const isPng = project.coverImage.toLowerCase().endsWith(".png");
  const subtitle = project.category || project.client;

  return (
    <Link
      href={`/${locale}/proyectos/${project.slug}`}
      data-cursor={viewMore}
      className="group block"
    >
      <div className="glow-ring rounded-2xl">
        <div
          data-glow
          className={`relative w-full aspect-[4/5] overflow-hidden rounded-2xl ${
            isPng ? "bg-[#efece9]" : "bg-surface-container"
          }`}
        >
          <Image
            src={project.coverImage}
            alt=""
            fill
            className={`transition-all duration-700 ease-out group-hover:scale-105 ${
              isPng ? "object-contain p-[14%] pb-[26%]" : "object-cover"
            } ${project.previewImage ? "group-hover:opacity-0" : ""}`}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
          {project.previewImage && (
            <Image
              src={project.previewImage}
              alt=""
              fill
              className="object-cover scale-110 opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          )}

          {/* The title lives inside the card, over a soft scrim. */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 pt-24 md:p-6 md:pt-28">
            <div className="min-w-0">
              <h3 className="font-display text-2xl md:text-3xl font-bold leading-[1.05] text-white">
                {project.title}
              </h3>
              {subtitle && (
                <p className="mt-1.5 truncate font-label text-[11px] uppercase text-white/70">
                  {subtitle}
                </p>
              )}
            </div>
            <ArrowRightIcon className="h-5 w-5 shrink-0 -rotate-45 text-white opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
          </div>
        </div>
      </div>
    </Link>
  );
}
