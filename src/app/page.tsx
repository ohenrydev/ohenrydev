import { SocialLinks } from "@/components/social-links";
import { TechBadge } from "@/components/tech-badge";
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  FileTextIcon,
  GithubIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import experience from "@/data/experience.json" with { type: "json" };
import featured_projects from "@/data/featuring_projects.json" with { type: "json" };
import main_technologies from "@/data/main_technologies.json" with { type: "json" };
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Henrique Martins - Tech Lead & Platform Engineer",
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-semibold text-olive mb-6 flex items-center">
      <span className="w-8 h-0.5 bg-amber mr-3"></span>
      {children}
    </h2>
  );
}

export default function Home() {
  const featured_posts = getAllPosts().slice(0, 3);
  return (
    <main className="pt-20 pb-16" id="home">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <section className="py-12 flex flex-col items-center text-center">
          <div className="relative size-48 mb-8 overflow-hidden blob-image hover:scale-[1.03] transition-transform duration-300">
            <Image
              fill
              priority
              src="/me.png"
              alt="Henrique Martins"
              className="object-cover"
            />
          </div>

          <div className="max-w-2xl mx-auto">
            <p className="text-amber mb-2">Hello, I&apos;m</p>
            <h1 className="text-4xl font-bold text-olive mb-3">
              Henrique Martins
            </h1>
            <p className="text-xl text-foreground/80 mb-2">
              Tech Lead &amp; Platform Engineer
            </p>
            <p className="text-muted-foreground mb-6">
              Building GenAI products for global customer experience. Curitiba,
              Brazil · remote, with US overlap.
            </p>

            <div className="flex justify-center mb-8">
              <SocialLinks />
            </div>

            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {main_technologies.map((tech) => (
                <TechBadge
                  key={tech.name}
                  name={tech.name}
                  variant={tech.variant as "olive" | "amber" | "earth"}
                />
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/projects"
                className="bg-olive text-white hover:bg-olive-dark px-6 py-3 rounded-md font-medium text-center transition-all hover:-translate-y-0.5"
              >
                Explore projects
              </Link>
              <Link
                href="/resume"
                className="bg-amber text-foreground hover:bg-amber-dark px-6 py-3 rounded-md font-medium text-center transition-all hover:-translate-y-0.5 flex items-center justify-center"
              >
                <FileTextIcon className="w-4 h-4 mr-2" />
                Resume
              </Link>
              <Link
                href="/blog"
                className="border-2 border-olive text-olive hover:bg-olive/5 px-6 py-3 rounded-md font-medium text-center transition-all hover:-translate-y-0.5"
              >
                Read the blog
              </Link>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-3xl mx-auto">
            <SectionTitle>About me</SectionTitle>
            <div className="space-y-4 text-muted-foreground">
              <p>
                I&apos;m a Tech Lead and Platform Engineer with 8+ years of
                shipping software. I started on Brazil&apos;s national military
                enlistment system, then built e-commerce platforms that handled
                ~2M visits on a single Black Friday. Today I build GenAI products
                used by ~70,000 people in 10 countries.
              </p>
              <p>
                At Atento Digital I lead front-end and QA engineering and own the
                shared platform every product depends on: federated identity,
                multi-tenant provisioning, feature flags, LLM cost tracking and
                deployment to Kubernetes.
              </p>
              <p>
                I&apos;m at my best on new, messy problems. I stay hands-on where
                it matters most: architecture, code review and the bug nobody
                else can find. I use AI every day, and I believe knowing when the
                agent got it wrong matters more than ever.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12" id="experience">
          <div className="max-w-3xl mx-auto">
            <SectionTitle>Experience</SectionTitle>
            <ol className="space-y-8 border-l-2 border-amber/40 pl-6">
              {experience.map((job) => (
                <li key={job.company}>
                  <h3 className="text-xl font-medium text-olive">
                    {job.company}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {job.location}
                  </p>
                  <div className="space-y-4">
                    {job.roles.map((role) => (
                      <div key={role.title}>
                        <p className="font-medium text-foreground">
                          {role.title}{" "}
                          <span className="text-sm font-normal text-amber-dark">
                            · {role.period}
                          </span>
                        </p>
                        <ul className="mt-2 list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                          {role.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-3xl mx-auto">
            <SectionTitle>Side projects</SectionTitle>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {featured_projects.map((project) => (
                <div
                  key={project.slug}
                  className="p-6 border border-border rounded-lg hover:border-olive/30 transition-all hover:shadow-sm hover:-translate-y-1 duration-300"
                >
                  <h3 className="text-xl font-medium text-olive mb-2">
                    {project.name}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm">
                    {project.brief}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techs.map((tech) => (
                      <TechBadge
                        key={tech.name}
                        name={tech.name}
                        variant={tech.variant as "olive" | "amber" | "earth"}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    <Link
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-medium text-olive hover:text-olive-dark transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5 mr-1" /> Showcase
                    </Link>
                    {project.live && (
                      <Link
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm font-medium text-amber hover:text-amber-dark transition-colors"
                      >
                        <ExternalLinkIcon className="w-3.5 h-3.5 mr-1" /> Live
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/projects"
                className="inline-flex items-center border-2 border-olive text-olive hover:bg-olive/5 px-6 py-2 rounded-md font-medium transition-all"
              >
                All projects <ArrowRightIcon className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-3xl mx-auto">
            <SectionTitle>Recent posts</SectionTitle>

            <div className="space-y-6 mb-6">
              {featured_posts.map((post) => (
                <div
                  key={post.slug}
                  className="p-6 border border-border rounded-lg hover:border-olive/30 transition-all hover:shadow-sm hover:-translate-y-1 duration-300"
                >
                  <h3 className="text-xl font-medium text-olive mb-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm">
                    {post.brief}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-sm font-medium text-amber hover:text-amber-dark transition-colors"
                  >
                    Read more <ArrowRightIcon className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/blog"
                className="inline-flex items-center border-2 border-olive text-olive hover:bg-olive/5 px-6 py-2 rounded-md font-medium transition-all"
              >
                All posts <ArrowRightIcon className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
