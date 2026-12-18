import { Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Scene3D } from "@/components/three/Scene3D";
import { profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal } from "./motion";

export function Contact() {
  const details = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: GithubIcon, label: "GitHub", value: "github.com/Laasya80", href: profile.github },
    {
      icon: LinkedinIcon,
      label: "LinkedIn",
      value: "laasya-shanmukhi-sai-kanneganti",
      href: profile.linkedin,
    },
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden">
      <div aria-hidden className="ambient absolute inset-0 opacity-70" />
      <Scene3D
        kind="globe"
        className="absolute left-1/2 top-1/2 aspect-square w-[130%] max-w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-35 lg:w-[65%] lg:opacity-45"
      />

      <div className="relative mx-auto w-full max-w-4xl px-5 py-20 text-center sm:px-8 lg:py-28">
        <Reveal>
          <p className="mb-3 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-cyan">
            <span aria-hidden className="h-px w-8 bg-brand" />
            Contact
            <span aria-hidden className="h-px w-8 bg-brand" />
          </p>
          <h2
            id="contact-title"
            className="mx-auto max-w-2xl text-4xl font-semibold leading-[1.08] text-balance sm:text-5xl"
          >
            Let's Build Something <span className="text-gradient">Extraordinary</span> Together.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
            Reach out directly via email or connect with me on GitHub and LinkedIn.
          </p>

          <div className="mt-8 flex justify-center">
            <Button asChild variant="brand" size="pill">
              <a href={`mailto:${profile.email}`}>
                <Send aria-hidden />
                Send an Email
              </a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2">
            {details.map((d) => {
              const body = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-violet/15 text-violet">
                    <d.icon aria-hidden className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {d.label}
                    </span>
                    <span className="block truncate font-medium">{d.value}</span>
                  </span>
                </>
              );
              return (
                <li key={d.label}>
                  {d.href ? (
                    <a
                      href={d.href}
                      {...(d.href.startsWith("http")
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className="glass flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-violet/50"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="glass flex items-center gap-4 rounded-2xl p-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
