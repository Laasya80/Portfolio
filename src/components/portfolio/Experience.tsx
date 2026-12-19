import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  Award,
  Briefcase,
  Download,
  ExternalLink,
  Eye,
  GitBranch,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { education, experience, type ExperienceItem } from "@/data/portfolio";
import { Reveal, Section } from "./motion";

/** Vertical line that draws itself as the timeline scrolls through the viewport. */
function Timeline({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  return (
    <ol ref={ref} className="relative space-y-6 pl-10 sm:pl-14">
      <span
        aria-hidden
        className="absolute bottom-2 left-[15px] top-2 w-px bg-hairline sm:left-[23px]"
      />
      <motion.span
        aria-hidden
        className="absolute bottom-2 left-[15px] top-2 w-px origin-top bg-brand sm:left-[23px]"
        style={{ scaleY: reduce ? 1 : scaleY }}
      />
      {children}
    </ol>
  );
}

function Node({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden
      className="glass-strong absolute -left-10 top-5 grid h-8 w-8 place-items-center rounded-full text-cyan sm:-left-14 sm:h-12 sm:w-12"
    >
      {children}
    </span>
  );
}

function CertificateActions({ job }: { job: ExperienceItem }) {
  if (!job.certificateUrl && !job.verifyUrl && !job.gitlabUrl) return null;
  const filename = job.certificateFilename ?? "Certificate.pdf";

  return (
    <div className="mt-6 rounded-2xl border border-hairline bg-background/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Award aria-hidden className="h-4 w-4 text-cyan" />
          Internship Certificate
        </p>
        {job.verifyCode ? (
          <span className="rounded-full bg-violet/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-lavender">
            ID: {job.verifyCode}
          </span>
        ) : null}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {job.certificateUrl ? (
          <>
            <Dialog>
              <DialogTrigger asChild>
                <Button type="button" variant="brand" size="pillSm">
                  <Eye aria-hidden />
                  View Certificate
                </Button>
              </DialogTrigger>
              <DialogContent className="flex h-[88vh] w-[calc(100vw-2rem)] max-w-4xl flex-col gap-3 rounded-3xl border border-hairline bg-card p-4 text-card-foreground shadow-2xl sm:p-6">
                <DialogHeader className="flex-row items-center justify-between gap-3 space-y-0 pr-8">
                  <DialogTitle className="truncate font-display text-base font-semibold sm:text-lg">
                    Certificate — {job.company}
                  </DialogTitle>
                  <div className="flex shrink-0 items-center gap-2">
                    <Button asChild variant="glass" size="pillSm">
                      <a href={job.certificateUrl} target="_blank" rel="noreferrer">
                        <ExternalLink aria-hidden />
                        <span className="hidden sm:inline">Open in tab</span>
                      </a>
                    </Button>
                    <Button asChild variant="brand" size="pillSm">
                      <a href={job.certificateUrl} download={filename}>
                        <Download aria-hidden />
                        <span className="hidden sm:inline">Download</span>
                      </a>
                    </Button>
                  </div>
                </DialogHeader>
                <div className="min-h-0 flex-1 overflow-hidden rounded-2xl border border-hairline bg-background">
                  <iframe
                    src={`${job.certificateUrl}#navpanes=0&view=FitH`}
                    title={`Certificate for ${job.company}`}
                    className="h-full w-full"
                  />
                </div>
              </DialogContent>
            </Dialog>

            <Button asChild variant="glass" size="pillSm">
              <a href={job.certificateUrl} download={filename}>
                <Download aria-hidden />
                Download
              </a>
            </Button>
          </>
        ) : null}

        {job.verifyUrl ? (
          <Button asChild variant="glass" size="pillSm">
            <a href={job.verifyUrl} target="_blank" rel="noreferrer">
              <ShieldCheck aria-hidden />
              Verify
            </a>
          </Button>
        ) : null}

        {job.gitlabUrl ? (
          <Button asChild variant="glass" size="pillSm">
            <a href={job.gitlabUrl} target="_blank" rel="noreferrer">
              <GitBranch aria-hidden />
              GitLab
            </a>
          </Button>
        ) : null}
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience & education"
      title={
        <>
          Where I've <span className="text-gradient">learned and built.</span>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">
        <div>
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Work experience
          </h3>
          <Timeline>
            {experience.map((job) => (
              <li key={job.company} className="relative">
                <Node>
                  <Briefcase className="h-4 w-4 sm:h-5 sm:w-5" />
                </Node>
                <Reveal>
                  <article className="glass gradient-border rounded-3xl p-6 sm:p-7">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan">
                      {job.period}
                    </p>
                    <h4 className="mt-2 text-2xl font-semibold leading-snug">{job.role}</h4>
                    <p className="mt-1 text-muted-foreground">{job.company}</p>
                    <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {job.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span
                            aria-hidden
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet"
                          />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    <CertificateActions job={job} />
                  </article>
                </Reveal>
              </li>
            ))}
          </Timeline>
        </div>

        <div id="education">
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Education
          </h3>
          <Timeline>
            {education.map((e, i) => (
              <li key={e.school} className="relative">
                <Node>
                  <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
                </Node>
                <Reveal delay={i * 0.08}>
                  <article className="glass rounded-3xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan">
                        {e.period}
                      </p>
                      <p className="rounded-full bg-violet/15 px-3 py-1 text-xs font-semibold text-lavender">
                        {e.score}
                      </p>
                    </div>
                    <h4 className="mt-3 text-lg font-semibold leading-snug">{e.school}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{e.detail}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </Timeline>
        </div>
      </div>
    </Section>
  );
}
