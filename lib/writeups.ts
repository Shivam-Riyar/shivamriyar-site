import fs from "fs";
import path from "path";
import matter from "gray-matter";

const WRITEUPS_DIR = path.join(process.cwd(), "content", "writeups");

export type WriteupMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  platform?: string; // e.g. "TryHackMe", "HackTheBox"
  difficulty?: string; // e.g. "Easy", "Medium", "Hard"
};

export function getWriteupSlugs(): string[] {
  if (!fs.existsSync(WRITEUPS_DIR)) return [];
  return fs
    .readdirSync(WRITEUPS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getWriteupBySlug(slug: string): {
  meta: WriteupMeta;
  content: string;
} | null {
  const filePath = path.join(WRITEUPS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  return {
    meta: {
      slug,
      title: data.title ?? slug,
      date: data.date ?? "",
      summary: data.summary ?? "",
      tags: data.tags ?? [],
      platform: data.platform ?? undefined,
      difficulty: data.difficulty ?? undefined,
    },
    content,
  };
}

export function getAllWriteups(): WriteupMeta[] {
  return getWriteupSlugs()
    .map((slug) => getWriteupBySlug(slug)?.meta)
    .filter((m): m is WriteupMeta => Boolean(m))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
