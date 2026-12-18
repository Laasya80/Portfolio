import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Bot, CheckCircle2, FileText, RotateCcw, User, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { TiltCard } from "./motion";

/** Shared frame: every preview is labelled as an illustration, never as a real screenshot. */
function PreviewFrame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <TiltCard max={5} className="h-full">
      <figure className="glass-strong gradient-border flex h-full flex-col overflow-hidden rounded-3xl">
        <div className="flex items-center gap-2 border-b border-hairline px-4 py-3">
          <span aria-hidden className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-violet/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-cyan/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-lavender/70" />
          </span>
          <span className="ml-2 truncate text-xs font-medium text-muted-foreground">{title}</span>
          <span className="ml-auto shrink-0 rounded-full border border-hairline px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-lavender">
            Illustration
          </span>
        </div>
        <div className="flex-1 p-4 sm:p-5">{children}</div>
        <figcaption className="border-t border-hairline px-4 py-2.5 text-[11px] text-muted-foreground">
          Concept illustration with sample data — not a screenshot of the actual project.
        </figcaption>
      </figure>
    </TiltCard>
  );
}

const samples = [
  {
    chip: "Attendance",
    question: "What attendance do I need to be eligible for exams?",
    answer:
      "Eligibility depends on meeting the minimum attendance set in the regulations. The cited clause also covers condonation.",
    cite: "Academic Regulations · p. 12",
    scores: [0.92, 0.84, 0.71],
  },
  {
    chip: "Re-evaluation",
    question: "How do I apply for re-evaluation of a paper?",
    answer:
      "Apply within the window announced after results, using the form described in the examination rules.",
    cite: "Examination Rules · p. 27",
    scores: [0.89, 0.8, 0.66],
  },
  {
    chip: "Credits",
    question: "How are credits counted towards promotion?",
    answer:
      "Promotion is based on the credits earned up to the previous semester, as set out in the promotion rules.",
    cite: "Academic Regulations · p. 31",
    scores: [0.94, 0.77, 0.69],
  },
] as const;

export function UniRegBotPreview() {
  const [active, setActive] = useState(0);
  const sample = samples[active] ?? samples[0];

  return (
    <PreviewFrame title="UniRegBot · Student portal">
      <div className="grid gap-4 sm:grid-cols-[1.35fr_1fr]">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Sample questions">
            {samples.map((s, i) => (
              <button
                key={s.chip}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  i === active
                    ? "border-violet/60 bg-violet/20 text-foreground"
                    : "border-hairline text-muted-foreground hover:text-foreground",
                )}
              >
                {s.chip}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-3"
            >
              <div className="ml-auto flex max-w-[92%] items-start gap-2">
                <p className="rounded-2xl rounded-tr-sm bg-violet/20 px-3.5 py-2.5 text-sm">
                  {sample.question}
                </p>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-violet/25 text-lavender">
                  <User aria-hidden className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="flex max-w-[95%] items-start gap-2">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cyan/20 text-cyan">
                  <Bot aria-hidden className="h-3.5 w-3.5" />
                </span>
                <div className="rounded-2xl rounded-tl-sm border border-hairline bg-surface px-3.5 py-2.5 text-sm">
                  <p className="text-muted-foreground">{sample.answer}</p>
                  <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-cyan/12 px-2.5 py-1 text-[11px] font-medium text-cyan">
                    <FileText aria-hidden className="h-3 w-3" />
                    {sample.cite}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="min-w-0 rounded-2xl border border-hairline bg-surface p-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Hybrid retrieval
          </p>
          <ul className="mt-3 space-y-2.5">
            {sample.scores.map((score, i) => (
              <li
                key={i}
                className={cn(
                  "rounded-xl border border-hairline p-2.5",
                  i === 0 && "border-cyan/40",
                )}
              >
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>Chunk {i + 1}</span>
                  <span className={cn("font-mono", i === 0 && "text-cyan")}>
                    {score.toFixed(2)}
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className="h-full rounded-full bg-brand"
                    initial={false}
                    animate={{ width: `${score * 100}%` }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PreviewFrame>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const;
const slots = ["9:00", "10:00", "11:00", "1:00"] as const;

type Cell = { subject: string; faculty: string; room: string } | null;

// Sample week. The clash: Faculty B is booked in two rooms on Tue 10:00.
const conflictGrid: Cell[][] = [
  [c("DSA", "A", "101"), c("DBMS", "B", "102"), c("OS", "C", "101"), c("AI", "D", "Lab 2")],
  [c("OS", "C", "101"), c("DBMS", "B", "103"), c("DSA", "A", "101"), c("CN", "E", "102")],
  [c("AI", "D", "102"), c("CN", "E", "101"), c("DBMS", "B", "102"), c("DSA", "A", "Lab 1")],
  [c("CN", "E", "101"), null, c("AI", "D", "102"), c("OS", "C", "Lab 2")],
  [c("DBMS", "B", "102"), c("DSA", "A", "101"), c("CN", "E", "101"), c("AI", "D", "102")],
];

function c(subject: string, faculty: string, room: string): Cell {
  return { subject, faculty, room };
}

export function TimetablePreview() {
  const [resolved, setResolved] = useState(false);

  return (
    <PreviewFrame title="Timetable Generator · CSE, Section A">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p
          role="status"
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium",
            resolved ? "bg-cyan/15 text-cyan" : "bg-destructive/15 text-destructive",
          )}
        >
          {resolved ? (
            <>
              <CheckCircle2 aria-hidden className="h-3.5 w-3.5" />
              No conflicts — schedule balanced
            </>
          ) : (
            <>
              <AlertTriangle aria-hidden className="h-3.5 w-3.5" />
              Clash: Faculty B double-booked, Tue 10:00
            </>
          )}
        </p>
        <button
          type="button"
          onClick={() => setResolved((r) => !r)}
          className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1.5 text-xs font-semibold transition-colors hover:border-violet/60"
        >
          {resolved ? (
            <>
              <RotateCcw aria-hidden className="h-3.5 w-3.5" />
              Show conflict again
            </>
          ) : (
            <>
              <Wand2 aria-hidden className="h-3.5 w-3.5" />
              Resolve conflict
            </>
          )}
        </button>
      </div>

      <div className="mt-4 overflow-x-auto">
        <div className="grid min-w-[420px] grid-cols-[auto_repeat(5,minmax(0,1fr))] gap-1.5 text-center text-[11px]">
          <span />
          {days.map((d) => (
            <span key={d} className="pb-1 font-semibold text-muted-foreground">
              {d}
            </span>
          ))}
          {slots.map((slot, row) => (
            <div key={slot} className="contents">
              <span className="self-center pr-1 text-right font-mono text-muted-foreground">
                {slot}
              </span>
              {days.map((day, col) => {
                const base = conflictGrid[col]?.[row] ?? null;
                const isClash = col === 1 && row === 1;
                const isFree = col === 3 && row === 1;
                // Resolving moves the clashing class into the free Thursday slot.
                const cell = resolved
                  ? isClash
                    ? null
                    : isFree
                      ? (conflictGrid[1]?.[1] ?? null)
                      : base
                  : base;
                return (
                  <div
                    key={day}
                    className={cn(
                      "relative h-14 rounded-xl border border-dashed border-hairline",
                      !cell && "bg-transparent",
                    )}
                  >
                    {cell ? (
                      <motion.div
                        {...(isClash || (resolved && isFree) ? { layoutId: "clash-cell" } : {})}
                        transition={{ type: "spring", stiffness: 260, damping: 26 }}
                        className={cn(
                          "absolute inset-0 flex flex-col items-center justify-center rounded-xl border px-1",
                          !resolved && isClash
                            ? "border-destructive/70 bg-destructive/15 text-destructive"
                            : resolved && isFree
                              ? "border-cyan/60 bg-cyan/15"
                              : "border-hairline bg-violet/12",
                        )}
                      >
                        <span className="font-semibold">{cell.subject}</span>
                        <span className="text-[10px] opacity-75">
                          {cell.faculty} · {cell.room}
                        </span>
                      </motion.div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </PreviewFrame>
  );
}
