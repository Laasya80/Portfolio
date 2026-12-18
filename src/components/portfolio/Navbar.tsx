import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navItems, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ResumeButton, ViewResumeButton } from "./ResumeButton";
import { ThemeToggle } from "./ThemeToggle";

type SectionId = (typeof navItems)[number]["id"];

/** Tracks which section sits across the middle of the viewport. */
function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const item of navItems) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Navbar() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="glass-strong relative mx-auto max-w-6xl overflow-hidden rounded-3xl">
        <nav
          aria-label="Primary"
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-2.5 sm:px-5 xl:flex xl:justify-between"
        >
          <a
            href="#home"
            className="font-display text-xl font-bold tracking-tight"
            aria-label={`${profile.name} — back to top`}
          >
            <span className="text-gradient">{profile.logo}</span>
            <span className="text-cyan">.</span>
          </a>

          <ul className="hidden items-center gap-0.5 xl:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative block rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-pill"
                        aria-hidden
                        className="absolute inset-0 rounded-full border border-violet/40 bg-violet/15"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <ViewResumeButton
              variant="glass"
              size="iconPill"
              iconOnly
              className="hidden h-9 w-9 sm:inline-flex"
            />
            <ResumeButton variant="brand" size="pillSm" className="hidden sm:inline-flex" />
            <Button
              type="button"
              variant="ghost"
              size="iconPill"
              className="h-10 w-10 xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X aria-hidden /> : <Menu aria-hidden />}
            </Button>
          </div>
        </nav>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden xl:hidden"
            >
              <ul className="grid gap-1 px-3 pb-4 pt-1 sm:grid-cols-2">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        // Scroll ourselves: the collapsing menu can cancel the browser's own jump.
                        e.preventDefault();
                        setOpen(false);
                        history.pushState(null, "", `#${item.id}`);
                        requestAnimationFrame(() =>
                          document.getElementById(item.id)?.scrollIntoView({ block: "start" }),
                        );
                      }}
                      aria-current={active === item.id ? "true" : undefined}
                      className={cn(
                        "block rounded-2xl px-4 py-3 text-base font-medium",
                        active === item.id
                          ? "bg-violet/15 text-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li className="grid grid-cols-2 gap-2 pt-2 sm:hidden">
                  <ViewResumeButton variant="glass" size="pill" className="w-full" />
                  <ResumeButton variant="brand" size="pill" className="w-full" />
                </li>
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <motion.div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-brand"
          style={{ scaleX: progress }}
        />
      </div>
    </header>
  );
}
