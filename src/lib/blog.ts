import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/**
 * Blog posts.
 *
 * One post = one `.md` file in `content/blog/`. The file name (without
 * `.md`) is the post's web address, e.g. `settle-new-fish.md` →
 * `/blog/settle-new-fish`. Each file starts with a small block between
 * `---` lines:
 *
 * ---
 * title: "Post title"
 * date: 2026-01-05
 * image: "/images/photo.jpg"
 * alt: "what the photo shows"
 * summary: "Optional one-line summary for cards. Defaults to the
 *           first paragraph when left out."
 * ---
 *
 * Everything below that block is the post text. Blank line = new
 * paragraph. `##` = heading, `**bold**`, `- ` = list, `[text](url)`
 * = link. The shop owner adds a post by dropping a file in that
 * folder (+ a photo in `public/images/`) and rebuilding — see
 * ADDING-BLOG-POSTS.md. Nothing in `src/lib/products.ts` needs editing.
 */

export interface BlogPost {
  slug: string;
  title: string;
  date: string; // "2026-01-05"
  image: string;
  alt: string;
  summary: string;
  html: string; // rendered post body (own page only)
}

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

type RawFrontmatter = {
  title?: unknown;
  date?: unknown;
  image?: unknown;
  alt?: unknown;
  summary?: unknown;
};

function readPostFile(fileName: string): BlogPost | null {
  const slug = fileName.replace(/\.md$/, "");
  const source = fs.readFileSync(path.join(BLOG_DIR, fileName), "utf8");
  const { data, content } = matter(source);
  const meta = data as RawFrontmatter;

  const title = typeof meta.title === "string" ? meta.title.trim() : "";
  const date =
    meta.date instanceof Date
      ? meta.date.toISOString().slice(0, 10)
      : typeof meta.date === "string"
        ? meta.date.trim()
        : "";
  const image = typeof meta.image === "string" ? meta.image.trim() : "";
  const alt = typeof meta.alt === "string" ? meta.alt.trim() : "";

  // A usable post needs at least a title, a date and some text.
  // Anything else is skipped (and warned about at build time) so one
  // bad file can never break the whole site.
  if (!title || !date || !content.trim()) {
    console.warn(
      `[blog] Skipping ${fileName}: it needs a title, a date and some text below the --- block.`
    );
    return null;
  }

  const body = content.trim();
  const firstParagraph = body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find(Boolean);
  const summary =
    typeof meta.summary === "string" && meta.summary.trim()
      ? meta.summary.trim()
      : (firstParagraph ?? "").replace(/\s+/g, " ");

  return {
    slug,
    title,
    date,
    image,
    alt,
    summary,
    html: marked.parse(body) as string,
  };
}

/** Every post, newest first. */
export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const posts = fs
    .readdirSync(BLOG_DIR)
    .filter((name) => name.endsWith(".md"))
    .map(readPostFile)
    .filter((post): post is BlogPost => post !== null);
  return posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

/** One post by its file name, or undefined when there is no such file. */
export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

/** The newest `count` posts (used by the home page preview). */
export function getRecentPosts(count: number): BlogPost[] {
  return getAllPosts().slice(0, count);
}
