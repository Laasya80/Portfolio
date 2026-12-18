import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Pause, Play, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Scene3D } from "@/components/three/Scene3D";
import { profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./icons";
import { ResumeButton, ViewResumeButton } from "./ResumeButton";

const EASE = [0.22, 1, 0.36, 1] as const;

function RotatingRoles() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % profile.roles.length), 2800);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <div className="flex items-center gap-3">
      <p className="sr-only">{profile.roles.join(", ")}</p>
      <div
        aria-hidden
        className="relative h-9 min-w-0 flex-1 overflow-hidden font-display text-xl font-medium sm:h-10 sm:text-2xl"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={index}
            initial={{ y: 26, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -26, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="absolute inset-0 flex items-center gap-3 truncate text-cyan"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-cyan shadow-glow" />
            <span className="truncate">{profile.roles[index]}</span>
          </motion.span>
        </AnimatePresence>
      </div>
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-hairline text-muted-foreground transition-colors hover:text-foreground"
      >
        {playing ? (
          <Pause aria-hidden className="h-3.5 w-3.5" />
        ) : (
          <Play aria-hidden className="h-3.5 w-3.5" />
        )}
        <span className="sr-only">{playing ? "Pause role titles" : "Play role titles"}</span>
      </button>
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const item = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 24 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-svh items-center overflow-hidden pb-24 pt-28"
    >
      {/* Ambient light and receding grid */}
      <div aria-hidden className="ambient absolute inset-0" />
      <div aria-hidden className="absolute inset-x-[-30%] bottom-[-10%] top-[52%] overflow-hidden">
        <div className="grid-floor h-[160%] w-full" />
      </div>

      <Scene3D
        kind="hero"
        className="absolute inset-x-0 top-12 h-[58svh] opacity-45 sm:opacity-60 lg:inset-y-0 lg:left-[48%] lg:right-0 lg:top-0 lg:h-auto lg:opacity-100 lg:[mask-image:linear-gradient(to_right,transparent,#000_22%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-b from-transparent via-background/55 to-background lg:hidden"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <motion.p
            {...item(0.05)}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            {profile.location}
          </motion.p>

          <motion.h1
            {...item(0.15)}
            className="text-4xl font-semibold leading-[1.05] text-balance sm:text-6xl lg:text-7xl"
          >
            <span className="mb-3 block text-xl font-medium text-muted-foreground sm:text-2xl">
              Hi, I'm
            </span>
            <span className="text-gradient">{profile.name}</span>
          </motion.h1>

          <motion.div {...item(0.3)} className="mt-6">
            <RotatingRoles />
          </motion.div>

          <motion.p
            {...item(0.4)}
            className="mt-6 font-display text-xl leading-snug text-foreground sm:text-2xl"
          >
            “{profile.tagline}”
          </motion.p>

          <motion.p
            {...item(0.5)}
            className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg"
          >
            {profile.description}
          </motion.p>

          <motion.div {...item(0.62)} className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild variant="brand" size="pill">
              <a href="#projects">
                Explore My Work
                <ArrowRight aria-hidden />
              </a>
            </Button>
            <ViewResumeButton />
            <ResumeButton />
            <Button asChild variant="glass" size="pill">
              <a href="#contact">
                <Send aria-hidden />
                Let's Connect
              </a>
            </Button>
          </motion.div>

          <motion.div {...item(0.74)} className="mt-8 flex items-center gap-3">
            <Button asChild variant="glass" size="iconPill">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                <GithubIcon aria-hidden />
              </a>
            </Button>
            <Button asChild variant="glass" size="iconPill">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon aria-hidden />
              </a>
            </Button>
            <span aria-hidden className="ml-1 h-px w-12 bg-brand" />
            <span className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Find me online
            </span>
          </motion.div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-foreground"
      >
        <span className="flex h-9 w-5 justify-center rounded-full border border-hairline pt-1.5">
          <span className="animate-scroll-dot h-1.5 w-1.5 rounded-full bg-cyan" />
        </span>
        Scroll
      </a>
    </section>
  );
}
