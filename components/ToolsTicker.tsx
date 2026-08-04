import type { Dictionary } from "@/lib/dictionaries";

export default function ToolsTicker({ tools, dict }: { tools: string[]; dict: Dictionary }) {
  const track = (key: string) => (
    <div className="flex items-center gap-8 md:gap-12 px-6" key={key}>
      {tools.map((tool) => (
        <span key={tool} className="flex items-center gap-8 md:gap-12">
          <span className="font-display text-4xl md:text-6xl text-surface uppercase opacity-80 hover:opacity-100 hover:text-primary transition-all cursor-default">
            {tool}
          </span>
          <span className="font-display text-4xl md:text-6xl text-surface opacity-30">/</span>
        </span>
      ))}
    </div>
  );

  return (
    <section
      id="herramientas"
      className="w-full bg-on-surface py-8 md:py-12 overflow-hidden border-y-4 border-on-surface flex items-center"
      aria-label={dict.nav.tools}
    >
      <div className="flex whitespace-nowrap animate-marquee">
        {track("a")}
        {track("b")}
      </div>
    </section>
  );
}
