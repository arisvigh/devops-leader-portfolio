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
            <div className="mb-8 grid gap-3 rounded-2xl border p-6 sm:grid-cols-3">
              {item.frontMatter.metrics.map((m) => (
                <div key={m.label}>
                  <div className="text-xl font-semibold">{m.value}</div>
                  <div className="text-sm text-muted-foreground">{m.label}</div>
                </div>
              ))}
            </div>
          ) : null}

          <article
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: body }}
          />
        </Section>
      </main>
    );
  } catch {
    return notFound();
  }
}

