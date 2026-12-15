import fs from "fs";
import path from "path";

/** The four characteristic colours of a project's cover (see scripts/extract-palettes.mjs). */
export function getPalette(slug: string): string[] {
  const file = path.join(process.cwd(), "content", "palettes.json");
  if (!fs.existsSync(file)) return [];
  try {
    const all = JSON.parse(fs.readFileSync(file, "utf8")) as Record<string, string[]>;
    return all[slug] ?? [];
  } catch {
    return [];
  }
}
