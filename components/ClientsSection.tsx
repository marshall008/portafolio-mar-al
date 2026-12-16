import { getClients } from "@/lib/clients";
import type { Dictionary } from "@/lib/dictionaries";
import Reveal from "./Reveal";

const SIZES = {
  tall: "h-16 md:h-20",
  wide: "h-8 md:h-11",
} as const;

/** "Who I've worked with": client logos in white, straight on the page background. */
export default function ClientsSection({ dict }: { dict: Dictionary }) {
  const clients = getClients();
  if (clients.length === 0) return null;

  return (
    <section className="px-edge-mobile md:px-edge-desktop pb-24 md:pb-32">
      <div className="mb-10 md:mb-14 grid gap-6 md:grid-cols-12">
        <h2 className="font-display font-black uppercase text-4xl md:text-6xl leading-none md:col-span-5">
          {dict.clients.title}
        </h2>
        <p className="font-display text-lg md:text-2xl font-light leading-snug text-on-surface-variant md:col-span-7">
          {dict.clients.lead}
        </p>
      </div>

      <ul className="flex flex-wrap items-center gap-x-10 gap-y-8 md:gap-x-16">
        {clients.map((client, i) => (
          <li key={client.name}>
            <Reveal delay={i * 0.08}>
              {/* The white logo is a mask, so a hover gradient can fill its shape. */}
              <div className="client-logo">
                <span
                  role="img"
                  aria-label={client.name}
                  className={`client-logo-mark ${SIZES[client.size]}`}
                  style={
                    {
                      aspectRatio: `${client.width} / ${client.height}`,
                      "--logo": `url(${client.logo})`,
                    } as React.CSSProperties
                  }
                />
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
