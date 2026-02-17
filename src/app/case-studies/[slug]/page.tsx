import { getSlugs, getItemBySlug, markdownToHtml } from "@/lib/content";
import { Section } from "@/components/Section";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getSlugs("content/case-studies").map((f) => ({
    slug: f.replace(/\.md$/, ""),
  }));
}

export default async function CaseStudyDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  try {
    const item = getItemBySlug("content/case-studies", slug);
    const body = await markdownToHtml(item.content);

    return (
      <main>
        <Section title={item.frontMatter.title} subtitle={item.frontMatter.summary}>
          {item.frontMatter.metrics?.length ? (
            <div className="mb-12 grid gap-4 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-transparent p-8 sm:grid-cols-2 lg:grid-cols-4">
              {item.frontMatter.metrics.map((m) => (
                <div key={m.label} className="space-y-2">
                  <div className="text-3xl font-bold text-blue-600">{m.value}</div>
                  <div className="text-sm font-medium text-slate-600">{m.label}</div>
                </div>
              ))}
            </div>
          ) : null}

          {item.frontMatter.tags?.length ? (
            <div className="mb-8 flex flex-wrap gap-2">
              {item.frontMatter.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          <article
            className="prose prose-lg prose-h2:text-2xl prose-h2:font-bold prose-h2:text-slate-900 prose-h3:text-xl prose-h3:font-semibold prose-h3:text-slate-800 prose-p:text-slate-700 prose-strong:font-semibold prose-strong:text-slate-900 prose-li:text-slate-700 prose-code:rounded prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:text-red-600 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-pre:rounded-lg prose-pre:bg-slate-900 prose-pre:text-slate-100 max-w-none dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: body }}
          />
        </Section>
      </main>
    );
  } catch {
    return notFound();
  }
}

