import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

// Blog posts live in /content/blog as Markdown files.
// To add a post: create a new `.md` file there with the same front-matter as the others.

const dir = path.join(process.cwd(), "content", "blog");

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  readingTime: number; // minutes
  draft: boolean;
  category: string; // Life, Startup, Tech, Freelance…
  emoji: string; // shown big on the cover
  color: string; // cover colour name, see post-list.tsx
};

function read(file: string) {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const { data, content } = matter(raw);
  const words = content.trim().split(/\s+/).length;
  const post: Post = {
    slug: file.replace(/\.md$/, ""),
    title: String(data.title ?? "Untitled"),
    summary: String(data.summary ?? ""),
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingTime: Math.max(1, Math.round(words / 220)),
    draft: Boolean(data.draft),
    category: String(data.category ?? "Tech"),
    emoji: String(data.emoji ?? "📝"),
    color: String(data.color ?? "violet"),
  };
  return { post, content };
}

export function getPosts(): Post[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => read(f).post)
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPost(slug: string) {
  const file = `${slug}.md`;
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(path.join(dir, file))) return null;
  const { post, content } = read(file);
  if (post.draft) return null;
  const html = await marked.parse(content);
  return { post, html };
}

export { formatDate } from "./date";
