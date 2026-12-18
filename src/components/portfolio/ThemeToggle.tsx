import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { setDark, useIsDark } from "@/lib/theme";

export function ThemeToggle() {
  const dark = useIsDark();
  return (
    <Button
      type="button"
      variant="ghost"
      size="iconPill"
      className="h-10 w-10 shrink-0"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setDark(!dark)}
    >
      {dark ? <Sun aria-hidden /> : <Moon aria-hidden />}
    </Button>
  );
}
