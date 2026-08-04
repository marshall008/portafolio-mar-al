import type { About } from "@/lib/content";
import { ArrowDownIcon } from "./Icons";

export default function Hero({ about }: { about: About }) {
  return (
    <section
      id="sobre-mi"
      className="min-h-screen relative w-full flex flex-col justify-center px-edge-mobile md:px-edge-desktop pt-32 md:pt-40 pb-24 md:pb-32 overflow-hidden bg-surface-bright"
    >
      <div className="absolute top-0 right-0 w-[65vw] md:w-[50vw] h-full bg-primary -skew-x-12 translate-x-1/4 opacity-90 z-0" />

      <div className="relative z-10 flex flex-col gap-6 max-w-3xl">
        <h1 className="font-display text-headline md:text-display-2xl text-on-surface uppercase leading-[0.9] md:leading-[0.8]">
          {about.taglineLines.map((line, i) => (
            <span key={i} className={i === 1 ? "text-primary block" : "block"}>
              {line}
            </span>
          ))}
        </h1>

        <div className="mt-6 md:mt-12 bg-surface p-6 md:p-8 max-w-lg shadow-xl relative z-20 border-l-4 border-on-surface">
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant">
            {about.bio}
          </p>
          <div className="mt-6 md:mt-8">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 bg-primary hover:bg-secondary text-on-primary font-label text-label uppercase py-4 px-8 transition-colors duration-300 w-full md:w-auto justify-center"
            >
              {about.cta}
              <ArrowDownIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
