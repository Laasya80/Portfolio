import type { ComponentType } from "react";
import { FaGithub, FaJava, FaLinkedinIn } from "react-icons/fa6";
import {
  SiCss,
  SiFlask,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import {
  Binary,
  Boxes,
  BrainCircuit,
  Database,
  FileSearch,
  GitMerge,
  Network,
  ScanSearch,
  Sparkles,
  Waypoints,
  Workflow,
} from "lucide-react";
import type { SkillIconKey } from "@/data/portfolio";

// Narrow props shared by lucide and react-icons components.
type Icon = ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

export const skillIcons: Record<SkillIconKey, Icon> = {
  python: SiPython,
  java: FaJava,
  javascript: SiJavascript,
  typescript: SiTypescript,
  sql: Database,
  dsa: Binary,
  oop: Boxes,
  html: SiHtml5,
  css: SiCss,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  flask: SiFlask,
  rest: Workflow,
  genai: Sparkles,
  llm: BrainCircuit,
  rag: FileSearch,
  embeddings: Network,
  semantic: ScanSearch,
  hybrid: GitMerge,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  supabase: SiSupabase,
  pgvector: Waypoints,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
};

export const GithubIcon: Icon = FaGithub;
export const LinkedinIcon: Icon = FaLinkedinIn;
