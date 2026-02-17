import Link from "next/link";
import { Section } from "@/components/Section";
import { getAllItems } from "@/lib/content";

export default function Writing() {
  const articles = getAllItems("content/writing");

  return (
    <main>
      <div className="border-b">
        <div className="mx-auto max-w-5xl px-4 py-14">
          <p className="text-sm text-muted-foreground">Insights & Analysis</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            Articles on DevOps, Reliability & Cloud Operations
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Practical insights, lessons learned, and analysis on building reliable systems at scale.
            Based on real-world experiences and proven patterns.
          </p>
        </div>
      </div>

      <Section title="All Articles" subtitle="">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/writing/${article.slug}`}
              className="group rounded-2xl border p-5 hover:bg-muted hover:border-blue-200 transition-all"
            >
              <div className="flex flex-col h-full">
                <div className="text-sm text-muted-foreground">{article.frontMatter.date}</div>
                <div className="mt-2 font-semibold text-lg group-hover:text-blue-600 transition-colors">
                  {article.frontMatter.title}
                </div>
                <div className="mt-2 flex-1 text-sm text-muted-foreground">
                  {article.frontMatter.summary}
                </div>
                {article.frontMatter.tags && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {article.frontMatter.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}
