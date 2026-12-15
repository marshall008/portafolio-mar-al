// Builds content/palettes.json: the 4 most characteristic colours of each
// project's cover image. Run it again after changing a cover:
//   node scripts/extract-palettes.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import matter from "gray-matter";

const root = process.cwd();
const dir = path.join(root, "content", "ca", "projects");
const out = {};

const hex = (r, g, b) =>
  "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
  const slug = file.replace(/\.md$/, "");
  const { data } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
  const cover = path.join(root, "public", data.coverImage);

  const { data: px, info } = await sharp(cover)
    .resize(96, 96, { fit: "inside" })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Group pixels into coarse colour buckets, ignoring transparent ones.
  const buckets = new Map();
  for (let i = 0; i < info.width * info.height; i++) {
    const [r, g, b, a] = [px[i * 4], px[i * 4 + 1], px[i * 4 + 2], px[i * 4 + 3]];
    if (a < 128) continue;
    const key = (r >> 4) << 8 | (g >> 4) << 4 | (b >> 4);
    const e = buckets.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
    e.n++; e.r += r; e.g += g; e.b += b;
    buckets.set(key, e);
  }

  // Favour colourful buckets so a flat grey background doesn't win every time.
  const ranked = [...buckets.values()]
    .map((e) => {
      const c = [e.r / e.n, e.g / e.n, e.b / e.n];
      const sat = (Math.max(...c) - Math.min(...c)) / 255;
      return { c, score: e.n * (1 + sat * 2) };
    })
    .sort((a, b) => b.score - a.score);

  const picked = [];
  for (const { c } of ranked) {
    if (picked.every((p) => dist(p, c) > 70)) picked.push(c);
    if (picked.length === 4) break;
  }
  out[slug] = picked.map((c) => hex(...c));
  console.log(slug.padEnd(10), out[slug].join(" "));
}

fs.writeFileSync(path.join(root, "content", "palettes.json"), JSON.stringify(out, null, 2) + "\n");
