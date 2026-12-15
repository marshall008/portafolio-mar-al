import Link from "next/link";
import { SERVICE_KEYS } from "@/lib/constants";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { ArrowRightIcon } from "./Icons";
import Reveal from "./Reveal";

/** "What I do" (services) and "How I work" blocks of the home page. */
export default function StudioSections({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const s = dict.studio;

  return (
    <>
      <section className="px-edge-mobile md:px-edge-desktop pb-24 md:pb-32">
        <div className="mb-10 md:mb-14 grid gap-6 md:grid-cols-12">
          <h2 className="font-display font-black uppercase text-4xl md:text-6xl leading-none md:col-span-5">
            {s.whatTitle}
          </h2>
          <p className="font-display text-xl md:text-3xl font-bold leading-[1.2] md:col-span-7">
            {s.whatLead}
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 md:gap-4">
          {SERVICE_KEYS.map((key, i) => (
            <li key={key} className="h-full">
              <Reveal delay={i * 0.06} className="h-full">
                <div className="glow-ring glow-ring--soft h-full rounded-2xl">
                  <div
                    data-glow
                    className="flex h-full min-h-56 flex-col justify-between gap-10 rounded-2xl bg-surface-container p-6"
                  >
                    <span className="font-label text-label text-primary">0{i + 1}</span>
                    <div>
                      <h3 className="mb-2 font-display text-2xl font-bold leading-tight">
                        {dict.services[key]}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {s.serviceBodies[key]}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-edge-mobile md:px-edge-desktop pb-24 md:pb-32">
        <div className="mb-10 md:mb-14 grid gap-6 md:grid-cols-12">
          <h2 className="font-display font-black uppercase text-4xl md:text-6xl leading-none md:col-span-5">
            {s.howTitle}
          </h2>
          <p className="font-display text-xl md:text-3xl font-bold leading-[1.2] md:col-span-7">
            {s.howLead}
          </p>
        </div>

        <Reveal>
          <div className="glow-ring glow-ring--soft rounded-2xl">
            <div
              data-glow
              className="flex flex-col justify-between gap-10 rounded-2xl bg-surface-container p-7 md:flex-row md:items-end md:p-10"
            >
              <div>
                <h3 className="mb-4 font-display text-3xl md:text-5xl font-bold leading-tight">
                  {s.project.title}
                </h3>
                <p className="max-w-xl font-body text-body-md md:text-body-lg text-on-surface-variant">
                  {s.project.body}
                </p>
              </div>
              <Link
                href={`/${locale}/contact`}
                className="group inline-flex shrink-0 items-center gap-3 self-start font-label text-label uppercase text-primary hover:text-on-surface transition-colors md:self-end"
              >
                {s.project.cta}
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
