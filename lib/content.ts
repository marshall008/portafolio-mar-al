import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import type { Locale } from "./i18n";
import { isWorkSection, type WorkSection } from "./constants";

const CONTENT_DIR = path.join(process.cwd(), "content");

function projectsDir(locale: Locale) {
  return path.join(CONTENT_DIR, locale, "projects");
}

export type About = {
  name: string;
  role: string;
  taglineLines: string[];
  bio: string;
  location: string;
  email: string;
  cta: string;
  pillarsLead: string;
  pillars: { title: string; body: string }[];
  social: {
    instagram?: string;
    behance?: string;
    linkedin?: string;
  };
};

export type ProjectMeta = {
  slug: string;
  title: string;
  category: string;
  /** Which section of the Work page the project belongs to. */
  section: WorkSection;
  tags: string[];
  coverImage: string;
  year: number;
  client: string;
  order: number;
  summary: string;
  /** First gallery image different from the cover; shown on hover. */
  previewImage?: string;
};

export type GalleryImage = {
  src: string;
  caption?: string;
};

export type ProjectVideo = {
  src: string;
  poster?: string;
};

export type Project = ProjectMeta & {
  contentHtml: string;
  gallery: GalleryImage[];
  /** Optional hero video shown above the gallery. */
  video?: ProjectVideo;
};

export function getAbout(locale: Locale): About {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, locale, "about.json"), "utf8");
  return JSON.parse(raw) as About;
}

export type Photo = {
  src: string;
};

export function getPhotos(): Photo[] {
  const file = path.join(CONTENT_DIR, "photography.json");
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, "utf8")) as Photo[];
}

export function getTools(locale: Locale): string[] {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, locale, "tools.json"), "utf8");
  return JSON.parse(raw) as string[];
}

function readProjectMeta(locale: Locale, filename: string): ProjectMeta {
  const slug = filename.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(projectsDir(locale), filename), "utf8");
  const { data } = matter(raw);

  return {
    slug,
    title: data.title ?? slug,
    category: data.category ?? "",
    section: isWorkSection(data.section) ? data.section : "branding",
    tags: data.tags ?? [],
    coverImage: data.coverImage ?? "",
    year: data.year ?? new Date().getFullYear(),
    client: data.client ?? "",
    order: data.order ?? 0,
    summary: data.summary ?? "",
    previewImage: (Array.isArray(data.gallery) ? (data.gallery as GalleryImage[]) : []).find(
      (g) => g.src !== data.coverImage
    )?.src,
  };
}

export function getProjects(locale: Locale): ProjectMeta[] {
  const dir = projectsDir(locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => readProjectMeta(locale, f))
    .sort((a, b) => a.order - b.order);
}

export function getProjectSlugs(locale: Locale): string[] {
  const dir = projectsDir(locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export async function getProjectBySlug(locale: Locale, slug: string): Promise<Project | null> {
  const filePath = path.join(projectsDir(locale), `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const processed = await remark().use(html).process(content);

  return {
    ...readProjectMeta(locale, `${slug}.md`),
    contentHtml: processed.toString(),
    gallery: Array.isArray(data.gallery) ? (data.gallery as GalleryImage[]) : [],
    video:
      data.video && typeof data.video.src === "string"
        ? { src: data.video.src, poster: data.video.poster }
        : undefined,
  };
}
