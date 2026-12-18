import Link from "next/link";
import {
  CalendarIcon,
  GithubIcon,
  GlobeIcon,
  LinkedinIcon,
  MapPinIcon,
} from "lucide-react";
import { PrintButton } from "@/components/print-button";
import experience from "@/data/experience.json" with { type: "json" };
import projects from "@/data/projects.json" with { type: "json" };

export const metadata = {
  title: "Resume - Henrique Martins",
  description:
    "Resume of Henrique Martins, Tech Lead & Platform Engineer: GenAI products, IAM, multi-tenant SaaS and Kubernetes.",
  alternates: { canonical: "/resume" },
};

const SKILLS: { group: string; items: string[] }[] = [
  { group: "Leadership", items: ["Technical direction", "Code review", "1:1s", "Platform ownership"] },
  { group: "GenAI", items: ["LLM products", "RAG", "Agents", "LLM evaluation", "Azure AI Foundry", "LiteLLM"] },
  { group: "Platform & Cloud", items: ["Kubernetes (AKS)", "Argo CD", "Terraform", "Multi-tenant SaaS", "Feature flags", "AWS"] },
  { group: "Identity", items: ["SAML", "OAuth 2.0", "OIDC", "User directories"] },
  { group: "Front end", items: ["React", "Next.js", "TypeScript", "Design systems", "Tailwind CSS"] },
  { group: "Back end & data", items: ["Node.js", "Python", "FastAPI", "C#/.NET", "MongoDB", "PostgreSQL"] },
  { group: "Quality", items: ["Playwright", "Vitest", "Test automation", "Security testing"] },
];

const LINKS = [
  { href: "https://ohenry.dev", label: "ohenry.dev", Icon: GlobeIcon },
  { href: "https://www.linkedin.com/in/ohenrydev", label: "linkedin.com/in/ohenrydev", Icon: LinkedinIcon },
  { href: "https://github.com/ohenrydev", label: "github.com/ohenrydev", Icon: GithubIcon },
];

const sideProjects = projects.filter(
  (p) => p.group === "side" && p.repo?.endsWith("-showcase")
);

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[0.95rem] font-extrabold uppercase tracking-wide text-foreground border-b-[3px] border-olive pb-1 mb-3">
      {children}
    </h2>
  );
}

function Meta({ period, place }: { period: string; place?: string }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground mb-1">
      <span className="inline-flex items-center">
        <CalendarIcon className="w-3 h-3 mr-1" />
        {period}
      </span>
      {place && (
        <span className="inline-flex items-center">
          <MapPinIcon className="w-3 h-3 mr-1" />
          {place}
        </span>
      )}
    </p>
  );
}

export default function Resume() {
  return (
    <main className="pt-24 pb-16 px-4 sm:px-6 print:p-0" id="resume">
      <div className="max-w-4xl mx-auto mb-4 flex justify-end print:hidden">
        <PrintButton />
      </div>

      <article className="max-w-4xl mx-auto bg-white text-[13px] leading-snug border border-border rounded-lg shadow-sm p-8 sm:p-10 print:border-0 print:shadow-none print:rounded-none print:p-0 print:max-w-none print:text-[9.5pt]">
        <header className="mb-6">
          <h1 className="text-3xl font-extrabold text-foreground tracking-tight">
            Henrique Martins
          </h1>
          <p className="text-lg font-semibold text-olive">
            Tech Lead &amp; Platform Engineer
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center">
              <MapPinIcon className="w-3 h-3 mr-1" />
              Curitiba, Brazil (UTC−3) · Remote, US overlap
            </span>
            {LINKS.map(({ href, label, Icon }) => (
              <Link key={href} href={href} className="inline-flex items-center hover:text-olive">
                <Icon className="w-3 h-3 mr-1" />
                {label}
              </Link>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_15rem] gap-8 print:grid-cols-[1fr_13.5rem] print:gap-6">
          {/* Main column */}
          <div>
            <section className="mb-6">
              <Heading>Experience</Heading>
              <div className="space-y-4">
                {experience.map((job) =>
                  job.roles.map((role, i) => (
                    <div key={`${job.company}-${role.title}`} className="break-inside-avoid">
                      <h3 className="font-bold text-foreground text-[0.95rem]">
                        {role.title}
                      </h3>
                      {job.company !== "Earlier" && (
                        <p className="font-semibold text-olive">{job.company}</p>
                      )}
                      <Meta
                        period={role.period}
                        place={i === 0 ? job.location : undefined}
                      />
                      <ul className="list-disc pl-4 space-y-0.5 text-foreground/85">
                        {role.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))
                )}
              </div>
            </section>

            <section className="mb-6 break-inside-avoid">
              <Heading>Education</Heading>
              <div className="space-y-2">
                <div>
                  <h3 className="font-bold">Postgraduate Specialization, Computer Engineering</h3>
                  <p className="font-semibold text-olive">UNINTER</p>
                  <Meta period="Jul 2025 – Dec 2025" />
                </div>
                <div>
                  <h3 className="font-bold">Technologist Degree, Data Science</h3>
                  <p className="font-semibold text-olive">UNINTER</p>
                  <Meta period="Jan 2023 – May 2025" />
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside>
            <section className="mb-6">
              <Heading>Summary</Heading>
              <p className="text-foreground/85">
                Tech Lead and Platform Engineer with 8+ years of shipping
                software. I build GenAI products used by ~70,000 people in 10
                countries and own the platform under them: federated identity,
                multi-tenant provisioning, feature flags, LLM cost tracking and
                Kubernetes. Hands-on in architecture and code review.
              </p>
            </section>

            <section className="mb-6">
              <Heading>Skills</Heading>
              <div className="space-y-2.5">
                {SKILLS.map(({ group, items }) => (
                  <div key={group} className="break-inside-avoid">
                    <p className="font-semibold text-olive">{group}</p>
                    <p className="flex flex-wrap gap-x-2 gap-y-0.5 text-foreground/85">
                      {items.map((s) => (
                        <span key={s} className="border-b border-amber/70">
                          {s}
                        </span>
                      ))}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-6 break-inside-avoid">
              <Heading>Side projects</Heading>
              <ul className="space-y-1.5 text-foreground/85">
                {sideProjects.map((p) => (
                  <li key={p.slug}>
                    <Link href={p.repo!} className="font-semibold text-olive hover:underline">
                      {p.title}
                    </Link>
                    : {p.description.split(". ")[0].split(":")[0]}.
                  </li>
                ))}
              </ul>
            </section>

            <section className="break-inside-avoid">
              <Heading>Languages</Heading>
              <ul className="text-foreground/85">
                <li>
                  <span className="font-semibold">Portuguese</span> · native
                </li>
                <li>
                  <span className="font-semibold">English</span> · professional working
                </li>
              </ul>
            </section>
          </aside>
        </div>
      </article>
    </main>
  );
}
