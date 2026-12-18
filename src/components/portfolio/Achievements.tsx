import { Award, BadgeCheck, ExternalLink, FileText, Trophy, Users } from "lucide-react";
import { achievements, certifications } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal, Section, TiltCard } from "./motion";

const kindIcon = { Research: FileText, Hackathon: Trophy, Community: Users } as const;

export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Research & achievements"
      title={
        <>
          Milestones <span className="text-gradient">beyond the classroom.</span>
        </>
      }
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {achievements.map((a, i) => {
          const Icon = kindIcon[a.kind];
          return (
            <Reveal key={a.title} delay={i * 0.08} className={cn(i === 0 && "lg:col-span-2")}>
              <TiltCard max={i === 0 ? 3 : 7} className="h-full">
                <article
                  className={cn(
                    "glass gradient-border h-full rounded-3xl p-6 sm:p-8",
                    i === 0 && "ambient lg:flex lg:items-center lg:gap-8",
                  )}
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand text-primary-foreground shadow-glow">
                    <Icon aria-hidden className="h-6 w-6" />
                  </span>
                  <div className={cn("min-w-0", i === 0 ? "mt-5 lg:mt-0" : "mt-5")}>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan">
                      {a.kind}
                    </p>
                    <h3
                      className={cn(
                        "mt-2 font-semibold",
                        i === 0 ? "text-2xl sm:text-3xl" : "text-xl",
                      )}
                    >
                      {a.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{a.body}</p>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>

      <div id="certifications" className="mt-16 scroll-mt-28">
        <Reveal>
          <h3 className="mb-6 flex items-center gap-3 text-2xl font-semibold">
            <Award aria-hidden className="h-6 w-6 text-violet" />
            Certifications
          </h3>
        </Reveal>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, i) => (
            <li key={cert.title}>
              <Reveal delay={i * 0.07} className="h-full">
                <TiltCard className="h-full">
                  <article className="glass flex h-full flex-col overflow-hidden rounded-3xl">
                    {/* Certificate image slot: shows the image once `imageUrl` is set in the data file. */}
                    <div className="ambient relative grid aspect-[4/3] place-items-center border-b border-hairline">
                      {cert.imageUrl ? (
                        <img
                          src={cert.imageUrl}
                          alt={`${cert.title} certificate`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="grid place-items-center gap-2 text-center">
                          <span className="font-display text-3xl font-bold text-gradient">
                            {cert.issuer}
                          </span>
                          <BadgeCheck aria-hidden className="h-5 w-5 text-cyan" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
                        {cert.platform}
                      </p>
                      <h4 className="mt-2 font-semibold leading-snug">{cert.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>
                      {cert.verifyUrl ? (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-violet hover:underline"
                        >
                          Verify certificate <ExternalLink aria-hidden className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
