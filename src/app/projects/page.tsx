import Link from "next/link";
import { TechBadge } from "@/components/tech-badge";
import projects from "@/data/projects.json" with { type: "json" };
import { ExternalLinkIcon, GithubIcon, LockIcon } from "lucide-react";

export const metadata = {
  title: "Projects - Henrique Martins",
  description:
    "Side projects with public showcases, and professional work from GenAI platforms to high-traffic e-commerce.",
};

type Project = (typeof projects)[number];

const GROUPS: { id: string; title: string; intro: string }[] = [
  {
    id: "side",
    title: "Side projects",
    intro:
      "Things I build on my own time. The source is private; each showcase tells the story, shows how it was built, and takes feature requests and bug reports.",
  },
  {
    id: "work",
    title: "Professional work",
    intro:
      "Highlights from my jobs. Most of this code belongs to my employers, so there is no repo to show. Happy to go deeper in a conversation.",
  },
];

function ProjectCard({ project }: { project: Project }) {
  const isNda = project.nda === true;
  return (
    <div className="border border-border rounded-lg overflow-hidden hover:border-olive/30 hover:shadow-sm hover:-translate-y-1 transition-all duration-300">
      <div className="p-6">
        <div className="flex items-center mb-3">
          <h3 className="text-xl font-medium text-olive mr-2">
            {project.title}
          </h3>
          {isNda && (
            <LockIcon
              className="w-4 h-4 text-amber"
              aria-label="Under NDA"
            />
          )}
        </div>

        <p className="text-muted-foreground text-sm mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.techs.map((tech) => (
            <TechBadge
              key={tech.name}
              name={tech.name}
              variant={tech.variant as "olive" | "amber" | "earth"}
            />
          ))}
        </div>

        <div className="flex items-center space-x-4">
          {project.repo && (
            <Link
              href={project.repo}
              className="inline-flex items-center text-sm font-medium text-olive hover:text-olive-dark transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon className="w-4 h-4 mr-1" />
              {project.repo.endsWith("-showcase") ? "Showcase" : "Code"}
            </Link>
          )}

          {project.link && (
            <Link
              href={project.link}
              className="inline-flex items-center text-sm font-medium text-amber hover:text-amber-dark transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLinkIcon className="w-4 h-4 mr-1" />
              Live
            </Link>
          )}

          {isNda && !project.link && (
            <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-earth/10 text-amber-dark border border-earth/20">
              Details in a conversation
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <main className="pt-24 pb-16 px-4 sm:px-6" id="projects">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-olive mb-4">
            Projects
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            From GenAI platforms and identity infrastructure at work to the
            small apps I build for myself and the people around me.
          </p>
        </header>

        {GROUPS.map((group) => (
          <section key={group.id} className="mb-14" id={group.id}>
            <h2 className="text-2xl font-semibold text-olive mb-2 flex items-center">
              <span className="w-8 h-0.5 bg-amber mr-3"></span>
              {group.title}
            </h2>
            <p className="text-muted-foreground text-sm mb-6 max-w-2xl">
              {group.intro}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects
                .filter((p) => p.group === group.id)
                .map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
