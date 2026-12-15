import fs from "fs";
import path from "path";

/**
 * Social-media impact of a project. Stored in content/social.json (one list of
 * posts per project slug, shared by every language) so the numbers can be
 * refreshed without touching the project text. `null` means "not available".
 */
export type SocialPost = {
  platform: "instagram";
  /** Who published it: the designer's own account or the client's. */
  owner: "me" | "client";
  /** Account handle without the @. */
  handle: string;
  url: string;
  likes: number | null;
  comments: number | null;
  views: number | null;
  /** ISO date of the last time the numbers were read. */
  checkedAt: string;
};

type SocialFile = Record<string, SocialPost[]>;

function readAll(): SocialFile {
  const file = path.join(process.cwd(), "content", "social.json");
  if (!fs.existsSync(file)) return {};
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as SocialFile;
  } catch {
    return {};
  }
}

export function getSocialPosts(slug: string): SocialPost[] {
  return readAll()[slug] ?? [];
}
