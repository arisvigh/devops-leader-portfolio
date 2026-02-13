import Link from "next/link";
import { Section } from "@/components/Section";
import { getAllItems } from "@/lib/content";

export default function CaseStudiesPage() {
  const items = getAllItems("content/case-studies");

  return (
    <main>
      <Section title="Case Studies" subtitle="A selection of programs I’ve led: strategy, execution, outcomes.">
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((cs) => (
            <Link key={cs.slug} href={`/case-studies/${cs.slug}`} className="rounded-2xl border p-6 hover:bg-muted">
              <div className="text-sm text-muted-foreground">{cs.frontMatter.date}</div>
              <div className="mt-2 text-xl font-semibold">{cs.frontMatter.title}</div>
              <div className="mt-3 text-sm text-muted-foreground">{cs.frontMatter.summary}</div>
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}

