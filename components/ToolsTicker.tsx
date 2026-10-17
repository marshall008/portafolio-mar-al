import type { Dictionary } from "@/lib/dictionaries";

export default function ToolsTicker({ tools, dict }: { tools: string[]; dict: Dictionary }) {
  const track = (key: string) => (
    <div className="flex items-center gap-8 md:gap-12 px-4 md:px-6" key={key}>
      {tools.map((tool) => (
        <span key={tool} className="flex items-center gap-8 md:gap-12">
          <span className="font-display font-black text-4xl md:text-7xl uppercase text-on-surface/30 hover:text-primary transition-colors cursor-default">
            {tool}
          </span>
          <span className="font-display text-4xl md:text-7xl text-primary">/</span>
        </span>
      ))}
    </div>
  );

  return (
    <section
      className="w-full py-8 md:py-12 overflow-hidden border-y border-white/10 flex items-center"
      aria-label={dict.about.toolsTitle}
    >
      <div className="flex whitespace-nowrap animate-marquee">
        {track("a")}
        {track("b")}
      </div>
    </section>
  );
}
