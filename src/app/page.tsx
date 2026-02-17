import Link from "next/link";
import { Section } from "@/components/Section";
import { MetricStrip } from "@/components/MetricStrip";
import { getAllItems } from "@/lib/content";

export default function Home() {
  const caseStudies = getAllItems("content/case-studies").slice(0, 3);
  const articles = getAllItems("content/writing").slice(0, 3);

  const highlights = [
    { label: "Services / apps supported", value: "1000+" },
    { label: "Availability delivered", value: "99.99%" },
    { label: "Cloud migrations led", value: "100+ apps" },
    { label: "Security assessments", value: "Zero Trust" },
    { label: "Focus areas", value: "Reliability + FinOps" },
  ];

  return (
    <main>
      <div className="border-b">
        <div className="mx-auto max-w-5xl px-4 py-14">
          <p className="text-sm text-muted-foreground">DevOps / SRE / Platform Leadership</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            I build reliable platforms, high-performing teams, and cost-aware cloud operations.
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            I lead DevOps and SRE programs across global regions, modernize delivery pipelines, and
            improve reliability through SLOs, incident management, and automation.
          </p>

          <div className="mt-8 flex gap-3">
            <Link className="rounded-xl border px-4 py-2 hover:bg-muted" href="/case-studies">
              View Case Studies
            </Link>
            <Link className="rounded-xl border px-4 py-2 hover:bg-muted" href="/contact">
              Contact
            </Link>
          </div>

          <div className="mt-10">
            <MetricStrip items={highlights} />
          </div>

          {/* Certifications Section */}
          <div className="mt-12">
            <p className="text-sm font-semibold text-blue-600 uppercase">Certifications</p>
            <h2 className="mt-3 text-2xl font-semibold">Microsoft Certifications</h2>
            <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Azure Solutions Architect Expert",
                  icon: "🏗️",
                  description: "Designing scalable Azure solutions",
                },
                {
                  title: "DevOps Engineer Expert",
                  icon: "⚙️",
                  description: "CI/CD and infrastructure automation",
                },
                {
                  title: "Azure Administrator Associate",
                  icon: "👤",
                  description: "Managing Azure resources",
                },
                {
                  title: "Azure Security Engineer",
                  icon: "🔒",
                  description: "Implementing security controls",
                },
                {
                  title: "Azure AI Fundamentals",
                  icon: "🤖",
                  description: "AI and machine learning basics",
                },
              ].map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-start gap-4 rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-transparent p-4 hover:border-blue-300 hover:shadow-md transition-all"
                >
                  <div className="flex-shrink-0 text-3xl">{cert.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900">{cert.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{cert.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Section title="Featured Case Studies" subtitle="Outcome-driven initiatives, written like a leader.">
        <div className="grid gap-4 md:grid-cols-3">
          {caseStudies.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="rounded-2xl border p-5 hover:bg-muted"
            >
              <div className="text-sm text-muted-foreground">{cs.frontMatter.date}</div>
              <div className="mt-2 font-semibold">{cs.frontMatter.title}</div>
              <div className="mt-2 text-sm text-muted-foreground">{cs.frontMatter.summary}</div>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="What I optimize" subtitle="The themes I repeatedly deliver in enterprise environments.">
        <ul className="grid gap-3 md:grid-cols-2">
          <li className="rounded-2xl border p-5">Platform reliability: SLOs, error budgets, incident hygiene</li>
          <li className="rounded-2xl border p-5">Delivery velocity: standard CI/CD, release automation, guardrails</li>
          <li className="rounded-2xl border p-5">Cloud cost: visibility, governance, rightsizing, accountability</li>
          <li className="rounded-2xl border p-5">Team health: coaching, ownership, blameless postmortems</li>
        </ul>
      </Section>

      <Section title="Latest Articles" subtitle="Practical insights on DevOps, reliability, and cloud operations.">
        <div className="grid gap-4 md:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/writing/${article.slug}`}
              className="rounded-2xl border p-5 hover:bg-muted transition-colors"
            >
              <div className="text-sm text-muted-foreground">{article.frontMatter.date}</div>
              <div className="mt-2 font-semibold">{article.frontMatter.title}</div>
              <div className="mt-2 text-sm text-muted-foreground">{article.frontMatter.summary}</div>
              {article.frontMatter.tags && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {article.frontMatter.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}

