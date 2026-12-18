import { skillCategories } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { skillIcons } from "./icons";
import { Reveal, Section, TiltCard } from "./motion";

// Bento spans for the six categories, in the order they appear in the data file.
const spans = [
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-4",
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title={
        <>
          The tools I use to turn <span className="text-gradient">ideas into software.</span>
        </>
      }
      intro="Grouped by where they fit in my work. Hover a card to pick it up."
    >
      <div className="grid gap-5 lg:grid-cols-6">
        {skillCategories.map((cat, i) => (
          <Reveal
            key={cat.title}
            delay={(i % 2) * 0.08}
            className={cn(spans[i] ?? "lg:col-span-3")}
          >
            <article className="glass gradient-border h-full rounded-3xl p-6">
              <h3 className="text-lg font-semibold">{cat.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{cat.blurb}</p>
              <ul className="mt-5 flex flex-wrap gap-3 [perspective:900px]">
                {cat.skills.map((skill) => {
                  const Icon = skillIcons[skill.icon];
                  return (
                    <li key={skill.name}>
                      <TiltCard
                        max={16}
                        className="group flex items-center gap-2.5 rounded-2xl border border-hairline bg-surface px-3.5 py-2.5 text-sm font-medium transition-colors hover:border-violet/50"
                      >
                        <span
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-violet/12 text-violet transition-colors group-hover:bg-cyan/15 group-hover:text-cyan"
                          style={{ transform: "translateZ(18px)" }}
                        >
                          <Icon aria-hidden className="h-4 w-4" />
                        </span>
                        <span style={{ transform: "translateZ(10px)" }}>{skill.name}</span>
                      </TiltCard>
                    </li>
                  );
                })}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
