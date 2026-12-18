import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { GithubIcon } from "./icons";
import { Reveal, Section } from "./motion";
import { TimetablePreview, UniRegBotPreview } from "./ProjectPreviews";

function ProjectCard({ project, flip }: { project: Project; flip: boolean }) {
  const { links } = project;

  return (
    <article className="glass gradient-border overflow-hidden rounded-[2rem] p-5 sm:p-8">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
        <div className={cn("min-w-0 [perspective:1200px]", flip && "lg:order-2")}>
          {project.id === "uniregbot" ? <UniRegBotPreview /> : <TimetablePreview />}
        </div>

        <div className="min-w-0">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-cyan">
            <span className="font-mono text-base text-lavender">{project.index}</span>
            <span aria-hidden className="h-px w-8 bg-brand" />
            {project.duration}
          </p>
          <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">{project.name}</h3>
          <p className="mt-1.5 font-display text-lg text-lavender">{project.subtitle}</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>

          {project.metrics ? (
            <dl className="mt-5 grid grid-cols-2 gap-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="rounded-2xl border border-hairline bg-surface p-4">
                  <dd className="text-gradient font-display text-3xl font-semibold">{m.value}</dd>
                  <dt className="mt-1 text-xs text-muted-foreground">{m.label}</dt>
                </div>
              ))}
            </dl>
          ) : null}

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
            {project.stack.map((t) => (
              <li
                key={t}
                className="rounded-full border border-hairline bg-surface px-3 py-1 text-xs font-medium text-muted-foreground"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {links.project ? (
              <Button asChild variant="glass" size="pillSm">
                <a href={links.project} target="_blank" rel="noreferrer">
                  View Project <ArrowUpRight aria-hidden />
                </a>
              </Button>
            ) : null}
            {links.github ? (
              <Button asChild variant="glass" size="pillSm">
                <a href={links.github} target="_blank" rel="noreferrer">
                  <GithubIcon aria-hidden /> View Code
                </a>
              </Button>
            ) : null}
            {links.demo ? (
              <Button asChild variant="glass" size="pillSm">
                <a href={links.demo} target="_blank" rel="noreferrer">
                  <ExternalLink aria-hidden /> Live Demo
                </a>
              </Button>
            ) : null}
          </div>
        </div>
      </div>

    </article>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured projects"
      title={
        <>
          Things I've built to <span className="text-gradient">solve real problems.</span>
        </>
      }
    >
      <div className="space-y-8">
        {projects.map((p, i) => (
          <Reveal key={p.id}>
            <ProjectCard project={p} flip={i % 2 === 1} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
