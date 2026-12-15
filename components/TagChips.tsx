/** Up to four short tags, each wrapped in the site's glow ring. */
export default function TagChips({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-3 mb-8 md:mb-10">
      {tags.slice(0, 4).map((tag) => (
        <li key={tag} className="glow-ring glow-ring--soft rounded-full">
          <span
            data-glow
            className="block rounded-full bg-surface-container px-5 py-2.5 font-label text-label uppercase text-on-surface"
          >
            {tag}
          </span>
        </li>
      ))}
    </ul>
  );
}
