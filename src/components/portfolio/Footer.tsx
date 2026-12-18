import { ArrowUp, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./icons";

export function Footer() {
  return (
    <footer className="relative border-t border-hairline">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 py-10 sm:px-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="font-display text-lg font-medium">
            “Designed with curiosity. Built with passion.”
          </p>
          <p className="mt-2 text-sm text-muted-foreground">© 2026 {profile.name}</p>
        </div>
        <div className="flex items-center gap-2.5">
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
          <Button asChild variant="glass" size="iconPill">
            <a href={`mailto:${profile.email}`} aria-label="Send an email">
              <Mail aria-hidden />
            </a>
          </Button>
          <Button asChild variant="brand" size="pillSm" className="ml-2">
            <a href="#home">
              Back to top <ArrowUp aria-hidden />
            </a>
          </Button>
        </div>
      </div>
    </footer>
  );
}
