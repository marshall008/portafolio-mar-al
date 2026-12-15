"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProjectMeta } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { ArrowRightIcon } from "./Icons";

type View = "grid" | "list";

/**
 * The work page: the same projects as a grid of covers or as a typographic
 * index, where hovering a row floats a preview of its cover beside the cursor.
 */
export default function WorkIndex({
  projects,
  locale,
  grid,
  labels,
}: {
  projects: ProjectMeta[];
  locale: Locale;
  /** The grid, rendered on the server and passed through. */
  grid: ReactNode;
  labels: { view: string; grid: string; list: string; viewMore: string };
}) {
  const [view, setView] = useState<View>("grid");
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  function follow(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !preview.current) return;
    preview.current.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 150}px, 0)`;
  }

  return (
    <>
      <div
        role="group"
        aria-label={labels.view}
        className="mb-8 md:mb-12 flex gap-2 px-edge-mobile md:px-edge-desktop"
      >
        {(["grid", "list"] as const).map((v) => {
          const on = view === v;
          return (
            <button
              key={v}
              type="button"
              aria-pressed={on}
              onClick={() => setView(v)}
              className={`rounded-full px-5 py-2.5 font-label text-label uppercase transition-colors ${
                on
                  ? "bg-primary text-on-primary"
                  : "border border-white/20 text-on-surface hover:border-primary hover:text-primary"
              }`}
            >
              {v === "grid" ? labels.grid : labels.list}
            </button>
          );
        })}
      </div>

      {view === "grid" ? (
        grid
      ) : (
        <>
          <ul
            className="px-edge-mobile md:px-edge-desktop border-b border-white/15"
            onPointerMove={follow}
            onPointerLeave={() => setActive(null)}
          >
            {projects.map((project, i) => (
              <li
                key={project.slug}
                className="border-t border-white/15 transition-opacity duration-300"
                style={{ opacity: active === null || active === i ? 1 : 0.3 }}
                onPointerEnter={() => setActive(i)}
              >
                <Link
                  href={`/${locale}/proyectos/${project.slug}`}
                  data-cursor={labels.viewMore}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-5 md:grid-cols-[4rem_1fr_16rem_5rem_2rem] md:py-7"
                >
                  <span className="font-label text-label text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-3xl font-bold leading-none transition-colors group-hover:text-primary md:text-6xl">
                    {project.title}
                  </span>
                  <span className="hidden font-label text-label uppercase text-on-surface-variant md:block">
                    {project.category || project.client}
                  </span>
                  <span className="font-label text-label text-on-surface-variant">{project.year}</span>
                  <ArrowRightIcon className="hidden h-5 w-5 -rotate-45 self-center text-on-surface-variant transition-colors group-hover:text-primary md:block" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Cover preview that trails the pointer (mouse only). */}
          <div
            ref={preview}
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
          >
            <div
              className={`relative h-[300px] w-[240px] overflow-hidden rounded-2xl shadow-2xl transition-all duration-300 ${
                active === null ? "scale-90 opacity-0" : "scale-100 opacity-100"
              }`}
            >
              {projects.map((project, i) => {
                const isPng = project.coverImage.toLowerCase().endsWith(".png");
                return (
                  <div
                    key={project.slug}
                    className={`absolute inset-0 transition-opacity duration-200 ${
                      active === i ? "opacity-100" : "opacity-0"
                    } ${isPng ? "bg-[#efece9]" : "bg-surface-container"}`}
                  >
                    <Image
                      src={project.coverImage}
                      alt=""
                      fill
                      sizes="240px"
                      className={isPng ? "object-contain p-8" : "object-cover"}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </>
  );
}
