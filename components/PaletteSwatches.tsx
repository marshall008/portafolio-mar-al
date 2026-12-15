/** Pantone-style colour cards: a block of colour over its hex code. */
export default function PaletteSwatches({ colors, label }: { colors: string[]; label: string }) {
  if (colors.length === 0) return null;
  return (
    <section className="w-full px-edge-mobile md:px-edge-desktop pt-14 md:pt-20">
      <h2 className="mb-6 font-label text-label uppercase text-on-surface-variant glow-text">{label}</h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4 lg:max-w-4xl">
        {colors.map((hex) => (
          <li key={hex} className="glow-ring glow-ring--soft rounded-xl">
            <div data-glow className="overflow-hidden rounded-xl bg-surface-container">
              <div className="aspect-[4/3]" style={{ backgroundColor: hex }} />
              <p className="px-4 py-3 font-label text-[11px] uppercase text-on-surface">{hex}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
