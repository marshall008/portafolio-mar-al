"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/content";
import { ArrowRightIcon, CloseIcon } from "./Icons";

type Labels = { title: string; close: string; previous: string; next: string; zoom: string };

export default function PhotoGallery({ photos, labels }: { photos: Photo[]; labels: Labels }) {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setActive((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (active === null) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-2 md:gap-3 px-edge-mobile md:px-edge-desktop">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`${labels.title} ${i + 1}`}
            data-cursor={labels.zoom}
            className="group relative block w-full mb-2 md:mb-3 break-inside-avoid overflow-hidden bg-surface-container"
          >
            <Image
              src={photo.src}
              alt={`${labels.title} ${i + 1}`}
              width={0}
              height={0}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={labels.title}
          data-lenis-prevent
          className="fixed inset-0 z-[70] bg-black"
          onClick={close}
        >
          <div className="absolute inset-0 p-4 md:p-12">
            <div className="relative w-full h-full">
              <Image
                key={photos[active].src}
                src={photos[active].src}
                alt={`${labels.title} ${active + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
          </div>

          <button
            type="button"
            onClick={close}
            aria-label={labels.close}
            className="absolute top-4 right-4 md:top-6 md:right-8 p-3 text-on-surface hover:text-primary transition-colors"
          >
            <CloseIcon className="w-7 h-7" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label={labels.previous}
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-3 text-on-surface hover:text-primary transition-colors"
              >
                <ArrowRightIcon className="w-8 h-8 rotate-180" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label={labels.next}
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-3 text-on-surface hover:text-primary transition-colors"
              >
                <ArrowRightIcon className="w-8 h-8" />
              </button>
            </>
          )}

          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-label text-label text-on-surface-variant">
            {active + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  );
}
