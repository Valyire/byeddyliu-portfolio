import fs from "fs";
import path from "path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface DispatchPostMeta {
  slug: string;
  title_en: string;
  title_zh: string;
  date: string;
  category: string;
  category_zh: string;
  summary_en: string;
  summary_zh: string;
  readingTime: string;
  featured: boolean;
}

export interface DispatchPost extends DispatchPostMeta {
  contentEn: string;
  contentZh: string;
  tocEn: TocItem[];
  tocZh: TocItem[];
}

const DISPATCH_DIR = path.join(process.cwd(), "content", "dispatch");

function extractToc(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const lines = markdown.split(/\r?\n/);
  const items: TocItem[] = [];
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const rawText = match[2]
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[`*_~]/g, "")
      .trim();

    if (!rawText) continue;
    const id = slugger.slug(rawText);
    items.push({ id, text: rawText, level });
  }

  return items;
}

function splitBilingualContent(rawBody: string): {
  contentEn: string;
  contentZh: string;
} {
  const enMarker = "<!-- lang:en -->";
  const zhMarker = "<!-- lang:zh -->";

  const enIndex = rawBody.indexOf(enMarker);
  const zhIndex = rawBody.indexOf(zhMarker);

  if (enIndex !== -1 && zhIndex !== -1) {
    if (enIndex < zhIndex) {
      return {
        contentEn: rawBody.slice(enIndex + enMarker.length, zhIndex).trim(),
        contentZh: rawBody.slice(zhIndex + zhMarker.length).trim(),
      };
    }
    return {
      contentZh: rawBody.slice(zhIndex + zhMarker.length, enIndex).trim(),
      contentEn: rawBody.slice(enIndex + enMarker.length).trim(),
    };
  }

  const trimmed = rawBody.trim();
  return {
    contentEn: trimmed,
    contentZh: trimmed,
  };
}

function parsePostFile(fileName: string): DispatchPost {
  const slug = fileName.replace(/\.mdx?$/, "");
  const fullPath = path.join(DISPATCH_DIR, fileName);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const { contentEn, contentZh } = splitBilingualContent(content);

  return {
    slug,
    title_en: String(data.title_en ?? slug),
    title_zh: String(data.title_zh ?? data.title_en ?? slug),
    date: String(data.date ?? ""),
    category: String(data.category ?? "Insights"),
    category_zh: String(data.category_zh ?? data.category ?? "深度洞察"),
    summary_en: String(data.summary_en ?? ""),
    summary_zh: String(data.summary_zh ?? data.summary_en ?? ""),
    readingTime: String(data.readingTime ?? "5 min"),
    featured: Boolean(data.featured),
    contentEn,
    contentZh,
    tocEn: extractToc(contentEn),
    tocZh: extractToc(contentZh),
  };
}

export function getAllDispatchPosts(): DispatchPostMeta[] {
  if (!fs.existsSync(DISPATCH_DIR)) return [];
  const files = fs
    .readdirSync(DISPATCH_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const posts = files.map((file) => {
    const parsed = parsePostFile(file);
    return {
      slug: parsed.slug,
      title_en: parsed.title_en,
      title_zh: parsed.title_zh,
      date: parsed.date,
      category: parsed.category,
      category_zh: parsed.category_zh,
      summary_en: parsed.summary_en,
      summary_zh: parsed.summary_zh,
      readingTime: parsed.readingTime,
      featured: parsed.featured,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getFeaturedDispatchPosts(limit = 3): DispatchPostMeta[] {
  const all = getAllDispatchPosts();
  const featured = all.filter((post) => post.featured);
  return (featured.length > 0 ? featured : all).slice(0, limit);
}

export function getDispatchPostBySlug(slug: string): DispatchPost | null {
  if (!fs.existsSync(DISPATCH_DIR)) return null;
  const mdxPath = path.join(DISPATCH_DIR, `${slug}.mdx`);
  const mdPath = path.join(DISPATCH_DIR, `${slug}.md`);

  if (fs.existsSync(mdxPath)) {
    return parsePostFile(`${slug}.mdx`);
  }
  if (fs.existsSync(mdPath)) {
    return parsePostFile(`${slug}.md`);
  }
  return null;
}
