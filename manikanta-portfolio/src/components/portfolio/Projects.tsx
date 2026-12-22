import { Box, Droplets, ExternalLink, Gauge, Github, Hospital, Plus, type LucideIcon } from "lucide-react";

import {
  filterProjects,
  projectFilters,
  projects,
  type Project,
  type ProjectIcon,
} from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { Reveal, trackSpotlight } from "./effects";
import { Placeholder, Section } from "./shared";

const icons: Record<ProjectIcon, LucideIcon> = {
  hospital: Hospital,
  blood: Droplets,
  speed: Gauge,
  print: Box,
};

function ProjectLink({
  href,
  label,
  missing,
  icon: Icon,
}: {
  href: string | null;
  label: string;
  missing: string;
  icon: LucideIcon;
}) {
  if (!href) {
    return (
      <Placeholder>
        <Plus className="size-3" /> {missing}
      </Placeholder>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-sm text-foreground transition-colors hover:border-primary-glow/60 hover:text-primary-glow"
    >
      <Icon className="size-4" /> {label}
    </a>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = icons[project.icon];
  return (
    <Reveal delay={index * 90} className="h-full">
      <article
        className="glass spotlight flex h-full flex-col rounded-3xl"
        onMouseMove={trackSpotlight}
        data-testid="project-card"
      >
        <div className="relative m-2 grid h-40 place-items-center overflow-hidden rounded-2xl bg-surface">
          <div className="bg-brand-gradient absolute -top-16 -right-10 size-48 rounded-full opacity-40 blur-3xl" />
          <div className="grid-lines absolute inset-0" />
          <span className="bg-brand-gradient relative grid size-16 place-items-center rounded-2xl text-primary-foreground shadow-glow">
            <Icon className="size-7" />
          </span>
          <span className="absolute top-3 left-4 font-mono text-[0.7rem] tracking-[0.2em] text-muted-foreground">
            PROJECT 0{index + 1}
          </span>
          {project.status ? (
            <span className="absolute top-3 right-3 rounded-full bg-background/70 px-2.5 py-1 font-mono text-[0.7rem] text-foreground">
              {project.status}
            </span>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col p-5 pt-4 sm:p-6 sm:pt-4">
          <h3 className="text-xl font-bold">{project.title}</h3>
          {project.description ? (
            <p className="mt-2.5 leading-relaxed text-muted-foreground">{project.description}</p>
          ) : (
            <Placeholder className="mt-3 w-fit">
              <Plus className="size-3" /> Add a short project description
            </Placeholder>
          )}
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
            {project.technologies ? (
              project.technologies.map((t) => (
                <li key={t} className="rounded-full bg-accent px-3 py-1 text-xs text-accent-foreground">
                  {t}
                </li>
              ))
            ) : (
              <li>
                <Placeholder>
                  <Plus className="size-3" /> Add technologies
                </Placeholder>
              </li>
            )}
          </ul>
          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <ProjectLink href={project.github} label="GitHub" missing="Add GitHub link" icon={Github} />
            <ProjectLink href={project.demo} label="Live demo" missing="Add live demo link" icon={ExternalLink} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects({
  filter,
  onFilterChange,
}: {
  filter: string | undefined;
  onFilterChange: (id: string) => void;
}) {
  const visible = filterProjects(projects, filter);
  const activeId = projectFilters.some((f) => f.id === filter) ? filter : "all";

  return (
    <Section
      id="projects"
      eyebrow="04 · Projects"
      title={
        <>
          Things I've <span className="text-gradient">built.</span>
        </>
      }
      lead="Academic and personal builds, each starting from a real-world problem. These are prototypes and learning work, not production medical or safety systems."
    >
      <Reveal>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {projectFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={activeId === f.id}
              onClick={() => onFilterChange(f.id)}
              className={cn(
                "rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-all hover:text-foreground",
                activeId === f.id && "bg-brand-gradient border-transparent text-primary-foreground shadow-glow",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </Reveal>
      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        {visible.map((project) => (
          <li key={project.title} className="animate-in fade-in zoom-in-95 duration-500">
            <ProjectCard project={project} index={projects.indexOf(project)} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
