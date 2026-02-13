import Image from "next/image";
import { Section } from "@/components/Section";

export default function Contact() {
  return (
    <main>
      <Section
        title="Get in Touch"
        subtitle="Let's discuss DevOps, cloud strategy, or how I can help your organization."
      >
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
          {/* Photo */}
          <div className="flex-shrink-0">
            <div className="relative w-64 h-64 rounded-2xl overflow-hidden shadow-lg border border-slate-200">
              <Image
                src="/vighnesh.jpg"
                alt="Vighnesh Naik"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            {/* Contact Methods */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Connect</h3>
                <div className="space-y-4">
                  <a
                    href="https://www.linkedin.com/in/vighneshnaik1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg border p-4 hover:bg-blue-50 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex-shrink-0">
                      <svg
                        className="h-6 w-6 text-blue-600"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.39v-1.2h-2.84v8.37h2.84v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.84M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69-.93 0-1.69.76-1.69 1.69 0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">LinkedIn</p>
                      <p className="text-sm text-muted-foreground">
                        linkedin.com/in/vighneshnaik1
                      </p>
                    </div>
                  </a>

                  <a
                    href="/Vighnesh_Naik_Resume.pdf"
                    download
                    className="flex items-center gap-3 rounded-lg border p-4 hover:bg-blue-50 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex-shrink-0">
                      <svg
                        className="h-6 w-6 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Download Resume</p>
                      <p className="text-sm text-muted-foreground">
                        Vighnesh_Naik_Resume.pdf
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">What I Help With</h3>
                <ul className="space-y-3 text-slate-700">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 text-blue-600">→</span>
                    <span>DevOps and SRE program strategy</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 text-blue-600">→</span>
                    <span>Cloud infrastructure modernization</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 text-blue-600">→</span>
                    <span>CI/CD pipeline design and governance</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 text-blue-600">→</span>
                    <span>Identity and access governance</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 text-blue-600">→</span>
                    <span>Reliability engineering and SLOs</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 text-blue-600">→</span>
                    <span>Cost optimization and FinOps</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 text-blue-600">→</span>
                    <span>Team leadership and mentoring</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold mb-4">About Me</h3>
            <div className="space-y-4 text-slate-700">
              <p>
                I'm a DevOps and SRE leader with 10+ years of experience building reliable,
                scalable cloud infrastructure and leading high-performing engineering teams.
              </p>
              <p>
                My focus is on outcomes: reducing production incidents, improving deployment
                frequency, optimizing cloud costs, and enabling teams to move fast without
                breaking things.
              </p>
              <p>
                I've led infrastructure modernization across healthcare, fintech, and SaaS
                organizations, working with teams of all sizes from startups to enterprises.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Experience Highlights</h3>
            <ul className="space-y-3">
              <li className="border-l-4 border-blue-600 pl-4">
                <p className="font-semibold text-sm">Infrastructure & Cloud</p>
                <p className="text-sm text-muted-foreground">
                  Azure, AWS, Kubernetes, Docker, IaC (Terraform, ARM)
                </p>
              </li>
              <li className="border-l-4 border-blue-600 pl-4">
                <p className="font-semibold text-sm">DevOps & Automation</p>
                <p className="text-sm text-muted-foreground">
                  Azure DevOps, GitHub Actions, CI/CD, release management
                </p>
              </li>
              <li className="border-l-4 border-blue-600 pl-4">
                <p className="font-semibold text-sm">Security & Compliance</p>
                <p className="text-sm text-muted-foreground">
                  Zero Trust, Identity governance, SOC2, FedRAMP, HIPAA
                </p>
              </li>
              <li className="border-l-4 border-blue-600 pl-4">
                <p className="font-semibold text-sm">Leadership</p>
                <p className="text-sm text-muted-foreground">
                  Team building, mentoring, strategic planning, change management
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50 p-8 text-center">
          <h3 className="text-2xl font-semibold text-slate-900 mb-3">
            Ready to discuss your infrastructure or DevOps challenges?
          </h3>
          <p className="text-slate-700 mb-6">
            Connect with me on LinkedIn to explore how I can help your organization build
            reliable, efficient, and secure cloud operations.
          </p>
          <a
            href="https://www.linkedin.com/in/vighneshnaik1/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700 transition-colors"
          >
            Connect on LinkedIn →
          </a>
        </div>
      </Section>
    </main>
  );
}
