import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkToc from "remark-toc";
import remarkDirective from "remark-directive";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeStringify from "rehype-stringify";

type FrontMatter = {
  title: string;
  date: string;
  tags?: string[];
  summary?: string;
  metrics?: { label: string; value: string }[];
};

const root = process.cwd();

export function getSlugs(dir: string) {
  const fullDir = path.join(root, dir);
  return fs.readdirSync(fullDir).filter((f) => f.endsWith(".md"));
}

export function getAllItems(dir: string) {
  const slugs = getSlugs(dir);
  const items = slugs.map((slug) => getItemBySlug(dir, slug.replace(/\.md$/, "")));
  return items.sort((a, b) => (a.frontMatter.date < b.frontMatter.date ? 1 : -1));
}

export function getItemBySlug(dir: string, slug: string) {
  const fullPath = path.join(root, dir, `${slug}.md`);
  const file = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(file);
  return { slug, frontMatter: data as FrontMatter, content };
}

export async function markdownToHtml(markdown: string) {
  const result = await remark()
    .use(remarkGfm)
    .use(remarkToc, { maxDepth: 3, heading: "Table of Contents" })
    .use(remarkDirective)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeStringify)
    .process(markdown);
  return result.toString();
}

