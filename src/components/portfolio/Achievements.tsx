import {
  Award,
  BadgeCheck,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Trophy,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { achievements, certifications, type Achievement, type Certification } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal, Section, TiltCard } from "./motion";

const kindIcon = { Research: FileText, Hackathon: Trophy, Community: Users } as const;

function AchievementCertificate({ item, featured }: { item: Achievement; featured: boolean }) {
  if (!item.certificateUrl) return null;
  const filename = item.certificateFilename ?? "Certificate.jpg";

  return (
    <Dialog>
      <div
        className={cn(
          featured
            ? "mt-6 w-full shrink-0 lg:mt-0 lg:w-80"
            : "mt-5 flex flex-col gap-3",
        )}
      >
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={`View certificate for ${item.title}`}
            className="group relative block w-full overflow-hidden rounded-2xl border border-hairline bg-background/60 text-left transition-colors hover:border-cyan/60 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img
              src={item.certificateUrl}
              alt={`${item.title} certificate`}
              loading="lazy"
              className="aspect-[1.42/1] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-background/50 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <span className="glass-strong inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-foreground">
                <Eye aria-hidden className="h-3.5 w-3.5 text-cyan" />
                View certificate
              </span>
            </span>
          </button>
        </DialogTrigger>

        <div className="mt-2.5 flex flex-wrap gap-2">
          <DialogTrigger asChild>
            <Button type="button" variant="brand" size="pillSm">
              <Eye aria-hidden />
              View Certificate
            </Button>
          </DialogTrigger>
          <Button asChild variant="glass" size="pillSm">
            <a href={item.certificateUrl} download={filename}>
              <Download aria-hidden />
              Download
            </a>
          </Button>
        </div>
      </div>

      <DialogContent className="flex max-h-[90vh] w-[calc(100vw-2rem)] max-w-4xl flex-col gap-3 rounded-3xl border border-hairline bg-card p-4 text-card-foreground shadow-2xl sm:p-6">
        <DialogHeader className="flex-row items-center justify-between gap-3 space-y-0 pr-8">
          <DialogTitle className="truncate font-display text-base font-semibold sm:text-lg">
            {item.title}
          </DialogTitle>
          <div className="flex shrink-0 items-center gap-2">
            <Button asChild variant="glass" size="pillSm">
              <a href={item.certificateUrl} target="_blank" rel="noreferrer">
                <ExternalLink aria-hidden />
                <span className="hidden sm:inline">Open in tab</span>
              </a>
            </Button>
            <Button asChild variant="brand" size="pillSm">
              <a href={item.certificateUrl} download={filename}>
                <Download aria-hidden />
                <span className="hidden sm:inline">Download</span>
              </a>
            </Button>
          </div>
        </DialogHeader>
        <div className="min-h-0 flex-1 overflow-auto rounded-2xl border border-hairline bg-background p-2">
          <img
            src={item.certificateUrl}
            alt={`${item.title} certificate`}
            className="mx-auto max-h-[72vh] w-auto rounded-xl object-contain"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

function CertificationActions({ cert }: { cert: Certification }) {
  if (!cert.pdfUrl && !cert.verifyUrl) return null;
  const filename = cert.pdfFilename ?? `${cert.issuer}_Certificate.pdf`;

  return (
    <div className="mt-auto flex flex-wrap gap-2 pt-4">
      {cert.pdfUrl ? (
        <>
          <Dialog>
            <DialogTrigger asChild>
              <Button type="button" variant="brand" size="pillSm">
                <Eye aria-hidden />
                View
              </Button>
            </DialogTrigger>
            <DialogContent className="flex h-[88vh] w-[calc(100vw-2rem)] max-w-4xl flex-col gap-3 rounded-3xl border border-hairline bg-card p-4 text-card-foreground shadow-2xl sm:p-6">
              <DialogHeader className="flex-row items-center justify-between gap-3 space-y-0 pr-8">
                <DialogTitle className="truncate font-display text-base font-semibold sm:text-lg">
                  {cert.issuer} — {cert.title}
                </DialogTitle>
                <div className="flex shrink-0 items-center gap-2">
                  <Button asChild variant="glass" size="pillSm">
                    <a href={cert.pdfUrl} target="_blank" rel="noreferrer">
                      <ExternalLink aria-hidden />
                      <span className="hidden sm:inline">Open in tab</span>
                    </a>
                  </Button>
                  <Button asChild variant="brand" size="pillSm">
                    <a href={cert.pdfUrl} download={filename}>
                      <Download aria-hidden />
                      <span className="hidden sm:inline">Download</span>
                    </a>
                  </Button>
                </div>
              </DialogHeader>
              <div className="min-h-0 flex-1 overflow-hidden rounded-2xl border border-hairline bg-background">
                <iframe
                  src={`${cert.pdfUrl}#navpanes=0&view=FitH`}
                  title={`${cert.issuer} ${cert.title} certificate`}
                  className="h-full w-full"
                />
              </div>
            </DialogContent>
          </Dialog>
          <Button asChild variant="glass" size="pillSm">
            <a href={cert.pdfUrl} download={filename} aria-label={`Download ${cert.title}`}>
              <Download aria-hidden />
            </a>
          </Button>
        </>
      ) : null}
      {cert.verifyUrl ? (
        <Button asChild variant="glass" size="pillSm">
          <a href={cert.verifyUrl} target="_blank" rel="noreferrer">
            <ExternalLink aria-hidden />
            Verify
          </a>
        </Button>
      ) : null}
    </div>
  );
}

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
          const featured = i === 0;
          return (
            <Reveal key={a.title} delay={i * 0.08} className={cn(featured && "lg:col-span-2")}>
              <TiltCard max={featured ? 3 : 7} className="h-full">
                <article
                  className={cn(
                    "glass gradient-border h-full rounded-3xl p-6 sm:p-8",
                    featured && "ambient lg:flex lg:items-center lg:gap-8",
                  )}
                >
                  <div className={cn("min-w-0 flex-1", featured && "lg:flex lg:items-start lg:gap-6")}>
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand text-primary-foreground shadow-glow">
                      <Icon aria-hidden className="h-6 w-6" />
                    </span>
                    <div className={cn("min-w-0", featured ? "mt-5 lg:mt-0" : "mt-5")}>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan">
                        {a.kind}
                      </p>
                      <h3
                        className={cn(
                          "mt-2 font-semibold",
                          featured ? "text-2xl sm:text-3xl" : "text-xl",
                        )}
                      >
                        {a.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-muted-foreground">{a.body}</p>
                    </div>
                  </div>
                  <AchievementCertificate item={a} featured={featured} />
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
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
                          {cert.platform}
                        </p>
                        {cert.date ? (
                          <span className="text-xs text-muted-foreground">{cert.date}</span>
                        ) : null}
                      </div>
                      <h4 className="mt-2 font-semibold leading-snug">{cert.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>
                      {cert.certId ? (
                        <p
                          className="mt-2 truncate font-mono text-[11px] text-muted-foreground"
                          title={`Certificate ID: ${cert.certId}`}
                        >
                          ID: {cert.certId}
                        </p>
                      ) : null}
                      <CertificationActions cert={cert} />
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
