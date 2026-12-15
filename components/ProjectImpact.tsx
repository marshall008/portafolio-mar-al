import type { SocialPost } from "@/lib/social";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { ArrowRightIcon, CommentIcon, HeartIcon, InstagramIcon, PlayIcon } from "./Icons";

function formatCount(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale, {
    notation: value >= 10000 ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(value);
}

function formatDate(iso: string, locale: Locale) {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }).format(date);
}

/** Shows how each social post of a project has performed, one glowing card per post. */
export default function ProjectImpact({
  posts,
  locale,
  dict,
}: {
  posts: SocialPost[];
  locale: Locale;
  dict: Dictionary;
}) {
  if (posts.length === 0) return null;
  const t = dict.projects;

  return (
    <section className="w-full px-edge-mobile md:px-edge-desktop pt-14 md:pt-20">
      <h2 className="mb-6 font-label text-label uppercase text-on-surface-variant glow-text">
        {t.impact}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => {
          const stats = [
            { key: "likes", value: post.likes, Icon: HeartIcon },
            { key: "comments", value: post.comments, Icon: CommentIcon },
            { key: "views", value: post.views, Icon: PlayIcon },
          ].filter((s) => s.value !== null);

          return (
            <a
              key={post.url}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-ring group rounded-2xl"
            >
              <div
                data-glow
                className="flex h-full flex-col justify-between gap-8 rounded-2xl bg-surface-container p-6 md:p-7"
              >
                <div className="flex items-center justify-between gap-4 font-label text-label uppercase text-on-surface-variant">
                  <span className="inline-flex items-center gap-2">
                    <InstagramIcon className="h-4 w-4 text-primary" />
                    {post.owner === "me" ? t.ownPost : t.clientPost}
                  </span>
                  <span>@{post.handle}</span>
                </div>

                <ul className="flex flex-wrap items-end gap-x-8 gap-y-3">
                  {stats.map(({ key, value, Icon }) => (
                    <li key={key} className="flex items-center gap-2.5">
                      <Icon className="h-5 w-5 text-primary" />
                      <span className="font-display text-4xl md:text-5xl font-bold leading-none">
                        {formatCount(value as number, locale)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between gap-4 font-label text-[11px] uppercase text-outline">
                  <span>
                    {t.updated} {formatDate(post.checkedAt, locale)}
                  </span>
                  <span className="inline-flex items-center gap-2 text-on-surface-variant transition-colors group-hover:text-primary">
                    {t.viewPost}
                    <ArrowRightIcon className="h-3.5 w-3.5 -rotate-45" />
                  </span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
