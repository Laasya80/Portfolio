import { Component, Suspense, lazy, useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { useIsDark } from "@/lib/theme";
import { cn } from "@/lib/utils";

const scenes = {
  hero: lazy(() => import("./HeroScene")),
  globe: lazy(() => import("./GlobeScene")),
};

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Lightweight CSS stand-in shown while a scene loads or when WebGL is unavailable. */
function Fallback({ kind }: { kind: keyof typeof scenes }) {
  if (kind === "globe") {
    return (
      <div className="absolute inset-0 grid place-items-center">
        <div
          className="aspect-square w-[70%] max-w-md rounded-full border border-hairline opacity-70"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, var(--glow-violet), transparent 60%), radial-gradient(circle at 70% 75%, var(--glow-cyan), transparent 55%)",
          }}
        />
      </div>
    );
  }
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div
        className="animate-orb aspect-square w-[52%] max-w-sm rounded-full"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, color-mix(in oklab, var(--lavender) 85%, white), var(--violet) 42%, color-mix(in oklab, var(--violet) 40%, black) 78%)",
          boxShadow: "0 0 120px var(--glow-violet), inset -30px -40px 80px var(--glow-cyan)",
        }}
      />
      <div className="absolute aspect-square w-[78%] max-w-xl rounded-full border border-violet/30" />
      <div className="absolute aspect-square w-[94%] max-w-2xl rounded-full border border-cyan/20" />
    </div>
  );
}

class SceneBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Mounts a WebGL scene only in the browser, pauses it while off screen, holds it still for
 * visitors who prefer reduced motion, and falls back to CSS when WebGL is missing.
 */
export function Scene3D({ kind, className }: { kind: keyof typeof scenes; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"pending" | "webgl" | "fallback">("pending");
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);
  const reduce = useReducedMotion();
  const dark = useIsDark();

  useEffect(() => {
    setMode(hasWebGL() ? "webgl" : "fallback");
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry?.isIntersecting ?? true),
      {
        rootMargin: "100px",
      },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Scene = scenes[kind];
  const fallback = <Fallback kind={kind} />;

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none", className)}
      {...(ready ? { "data-scene-ready": "" } : {})}
    >
      {mode === "webgl" ? (
        <SceneBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Scene animate={!reduce} active={active} dark={dark} onReady={() => setReady(true)} />
          </Suspense>
        </SceneBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
