import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { profile, stats } from "@/data/portfolio";
import { Reveal, Section, TiltCard } from "./motion";

function CountUp({ value, decimals }: { value: number; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(v),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return <span ref={ref}>{shown.toFixed(decimals)}</span>;
}

function Portrait() {
  const initials = profile.logo;
  return (
    <TiltCard max={7} className="mx-auto w-full max-w-sm">
      <div className="relative aspect-[4/5]">
        {/* Layered frame gives the portrait depth */}
        <div
          aria-hidden
          className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-cyan/35"
          style={{ transform: "translate3d(16px,16px,-40px)" }}
        />
        <div
          aria-hidden
          className="absolute inset-0 rounded-[2rem] border border-violet/40"
          style={{ transform: "translate3d(-12px,-12px,-20px)" }}
        />
        <div className="gradient-border glass relative h-full overflow-hidden rounded-[2rem]">
          {profile.portraitUrl ? (
            <img
              src={profile.portraitUrl}
              alt={`Portrait of ${profile.name}`}
              loading="lazy"
              width={800}
              height={1000}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="ambient grid h-full w-full place-items-center">
              <span className="text-gradient font-display text-7xl font-bold">{initials}</span>
            </div>
          )}
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background/85 to-transparent"
          />
          <div className="absolute inset-x-4 bottom-4 flex items-center gap-2 text-sm font-medium">
            <MapPin aria-hidden className="h-4 w-4 shrink-0 text-cyan" />
            <span className="truncate">{profile.location}</span>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title={
        <>
          Curious by nature, <span className="text-gradient">an engineer by craft.</span>
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <Portrait />
        </Reveal>

        <div className="grid gap-5 lg:col-span-7">
          <Reveal delay={0.1}>
            <div className="glass gradient-border rounded-3xl p-6 sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {profile.about.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-hairline pt-5 text-sm">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-violet/15 text-violet">
                  <GraduationCap aria-hidden className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-medium text-foreground">
                    B.Tech, Computer Science and Engineering
                  </span>
                  <span className="block text-muted-foreground">
                    Malla Reddy Engineering College for Women · 2023–2027
                  </span>
                </span>
              </div>
            </div>
          </Reveal>

          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.15 + i * 0.08}>
                <TiltCard className="glass h-full rounded-3xl p-5">
                  <dd className="font-display text-3xl font-semibold sm:text-4xl">
                    <span className="text-gradient">
                      <CountUp value={s.value} decimals={s.decimals} />
                    </span>
                    {s.suffix ? (
                      <span className="text-lg text-muted-foreground">{s.suffix}</span>
                    ) : null}
                  </dd>
                  <dt className="mt-2 text-sm text-muted-foreground">{s.label}</dt>
                </TiltCard>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
