import { getSlugs, getItemBySlug, markdownToHtml } from "@/lib/content";
import { Section } from "@/components/Section";
import { notFound } from "next/navigation";
import Link from "next/link";

export async function generateStaticParams() {
  return getSlugs("content/writing").map((f) => ({
    slug: f.replace(/\.md$/, ""),
  }));
}

export default async function ArticleDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  try {
    const item = getItemBySlug("content/writing", slug);
    const body = await markdownToHtml(item.content);

    return (
      <main>
        <div className="border-b">
          <div className="mx-auto max-w-4xl px-4 py-8">
            <Link
              href="/writing"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              ← Back to Articles
            </Link>
          </div>
        </div>

        <Section title={item.frontMatter.title} subtitle={item.frontMatter.summary}>
          <div className="flex items-center gap-4 mb-8 pb-6 border-b">
            <div>
              <p className="text-sm text-muted-foreground">Published {item.frontMatter.date}</p>
              {item.frontMatter.tags && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.frontMatter.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <article
            className="prose prose-lg prose-h2:text-2xl prose-h2:font-bold prose-h2:text-slate-900 prose-h3:text-xl prose-h3:font-semibold prose-h3:text-slate-800 prose-p:text-slate-700 prose-strong:font-semibold prose-strong:text-slate-900 prose-li:text-slate-700 prose-code:rounded prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:text-red-600 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-pre:rounded-lg prose-pre:bg-slate-900 prose-pre:text-slate-100 max-w-none dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: body }}
          />

          {/* Author CTA */}
          <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50 p-8 text-center">
            <p className="text-muted-foreground mb-4">
              Have thoughts or questions about this topic?
            </p>
            <a
              href="https://www.linkedin.com/in/vighneshnaik1/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-xl bg-blue-600 px-6 py-2 font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              Connect on LinkedIn →
            </a>
          </div>
        </Section>
      </main>
    );
  } catch {
    return notFound();
  }
}
