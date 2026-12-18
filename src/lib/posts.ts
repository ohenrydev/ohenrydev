import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/** Blog posts live in content/posts/<slug>.md, with YAML frontmatter. */
const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export interface PostMeta {
  slug: string;
  title: string;
  brief: string;
  /** ISO date, e.g. 2026-12-18. */
  date: string;
  readingTime: string;
  lang: string;
  author: string;
  /** Drafts build locally but never show in lists, sitemap or static routes. */
  draft?: boolean;
}

export interface Post extends PostMeta {
  body: string;
}

function readPost(file: string): Post {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  return {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title),
    brief: String(data.brief ?? ""),
    date: String(data.date),
    readingTime: String(data.readingTime ?? ""),
    lang: String(data.lang ?? "en"),
    author: String(data.author ?? "Henrique Martins"),
    draft: Boolean(data.draft),
    body: content,
  };
}

/** Published posts, newest first. */
export function getAllPosts(): Post[] {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(readPost)
    .filter((p) => !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
