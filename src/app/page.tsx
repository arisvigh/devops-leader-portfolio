import Link from "next/link";
import { Section } from "@/components/Section";
import { MetricStrip } from "@/components/MetricStrip";
import { getAllItems } from "@/lib/content";

export default function Home() {
  const caseStudies = getAllItems("content/case-studies").slice(0, 3);

  const highlights = [
    { label: "Services / apps supported", value: "100+" },
    { label: "Availability delivered", value: "99.99%" },
    { label: "Cloud migrations led", value: "10+ apps" },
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
    </main>
  );
}

