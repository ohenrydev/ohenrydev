import Link from "next/link";
import { PrintButton } from "@/components/print-button";
import experience from "@/data/experience.json" with { type: "json" };
import projects from "@/data/projects.json" with { type: "json" };

export const metadata = {
  title: "Resume - Henrique Martins",
  description:
    "Resume of Henrique Martins, Tech Lead & Platform Engineer: GenAI products, IAM, multi-tenant SaaS and Kubernetes.",
  alternates: { canonical: "/resume" },
};

const SKILLS: [string, string][] = [
  ["Leadership", "Technical direction, code review, 1:1s, cross-team platform ownership"],
  ["GenAI", "LLM products, RAG, agents, LLM evaluation, cost tracking (Azure AI Foundry, LiteLLM)"],
  ["Platform", "Kubernetes (AKS), Argo CD, Terraform, multi-tenant SaaS, feature flags"],
  ["Identity", "Federated IAM: SAML, OAuth 2.0 / OIDC, user directories"],
  ["Front end", "React, Next.js, TypeScript, design systems (Radix, Tailwind CSS)"],
  ["Back end", "Node.js, Python (FastAPI), C#/.NET, MongoDB, PostgreSQL, AWS (Lambda, SQS)"],
  ["Quality", "Playwright, Vitest, test automation strategy, security testing"],
];

const sideProjects = projects.filter((p) => p.group === "side" && p.repo?.endsWith("-showcase"));

export default function Resume() {
  return (
    <main className="pt-24 pb-16 px-4 sm:px-6 print:pt-0 print:pb-0" id="resume">
      <article className="max-w-3xl mx-auto text-sm leading-relaxed print:max-w-none print:text-[10.5pt]">
        <header className="flex flex-wrap items-start justify-between gap-4 mb-6 border-b border-border pb-4">
          <div>
            <h1 className="text-3xl font-bold text-olive">Henrique Martins</h1>
            <p className="text-lg text-foreground/80">
              Tech Lead &amp; Platform Engineer
            </p>
            <p className="text-muted-foreground mt-1">
              Curitiba, Brazil (UTC−3) · Remote, US overlap ·{" "}
              <Link href="https://ohenry.dev" className="text-olive underline">ohenry.dev</Link> ·{" "}
              <Link href="https://www.linkedin.com/in/ohenrydev" className="text-olive underline">linkedin.com/in/ohenrydev</Link> ·{" "}
              <Link href="https://github.com/ohenrydev" className="text-olive underline">github.com/ohenrydev</Link>
            </p>
          </div>
          <PrintButton />
        </header>

        <section className="mb-6">
          <h2 className="text-base font-semibold uppercase tracking-wide text-amber-dark mb-2">Summary</h2>
          <p className="text-foreground/85">
            Tech Lead and Platform Engineer with 8+ years of shipping software. I
            build GenAI products used by ~70,000 people in 10 countries and own the
            platform under them: federated identity, multi-tenant provisioning,
            feature flags, LLM cost tracking and Kubernetes. Hands-on in
            architecture and code review, and the person teams call for the bug
            nobody else can find.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-base font-semibold uppercase tracking-wide text-amber-dark mb-2">Experience</h2>
          <div className="space-y-4">
            {experience.map((job) => (
              <div key={job.company} className="break-inside-avoid">
                <p className="font-semibold text-olive">
                  {job.company}{" "}
                  <span className="font-normal text-muted-foreground">· {job.location}</span>
                </p>
                {job.roles.map((role) => (
                  <div key={role.title} className="mt-1">
                    <p className="font-medium">
                      {role.title}{" "}
                      <span className="font-normal text-muted-foreground">· {role.period}</span>
                    </p>
                    <ul className="list-disc pl-5 text-foreground/85">
                      {role.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6 break-inside-avoid">
          <h2 className="text-base font-semibold uppercase tracking-wide text-amber-dark mb-2">Skills</h2>
          <dl className="grid grid-cols-[7rem_1fr] gap-x-3 gap-y-1">
            {SKILLS.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-medium text-olive">{k}</dt>
                <dd className="text-foreground/85">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mb-6 break-inside-avoid">
          <h2 className="text-base font-semibold uppercase tracking-wide text-amber-dark mb-2">Side projects</h2>
          <ul className="list-disc pl-5 text-foreground/85">
            {sideProjects.map((p) => (
              <li key={p.slug}>
                <span className="font-medium text-olive">{p.title}</span>: {p.description.split(". ")[0]}.{" "}
                <span className="text-muted-foreground">({p.repo?.replace("https://", "")})</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid sm:grid-cols-2 gap-6 break-inside-avoid">
          <div>
            <h2 className="text-base font-semibold uppercase tracking-wide text-amber-dark mb-2">Education</h2>
            <ul className="text-foreground/85">
              <li>Postgraduate Specialization, Computer Engineering · UNINTER · 2025</li>
              <li>Technologist Degree, Data Science · UNINTER · 2025</li>
            </ul>
          </div>
          <div>
            <h2 className="text-base font-semibold uppercase tracking-wide text-amber-dark mb-2">Languages</h2>
            <ul className="text-foreground/85">
              <li>Portuguese (native)</li>
              <li>English (professional working proficiency)</li>
            </ul>
          </div>
        </section>
      </article>
    </main>
  );
}
