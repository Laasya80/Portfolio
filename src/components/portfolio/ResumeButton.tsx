import { Download, ExternalLink, Eye } from "lucide-react";
import { toast } from "sonner";
import { Button, type ButtonProps } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { profile } from "@/data/portfolio";

const RESUME_FILENAME = "Laasya_Kanneganti_Resume.pdf";

function notifyMissingResume() {
  toast("Resume is being added", {
    description: "The PDF isn't available here yet. Ask for it by email in the meantime.",
    action: {
      label: "Email",
      onClick: () => {
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Resume request")}`;
      },
    },
  });
}

/**
 * Downloads the resume PDF once `profile.resumeUrl` is set in src/data/portfolio.ts.
 * Until then it tells the visitor how to ask for it instead of failing silently.
 */
export function ResumeButton({
  variant = "glass",
  size = "pill",
  className,
}: Pick<ButtonProps, "variant" | "size" | "className">) {
  const props = { variant, size, ...(className ? { className } : {}) };
  if (profile.resumeUrl) {
    return (
      <Button asChild {...props}>
        <a href={profile.resumeUrl} download={RESUME_FILENAME}>
          <Download aria-hidden />
          Download Resume
        </a>
      </Button>
    );
  }
  return (
    <Button type="button" {...props} onClick={notifyMissingResume}>
      <Download aria-hidden />
      Download Resume
    </Button>
  );
}

/**
 * Opens an in-page preview modal for the resume PDF with direct actions to
 * open it in a new tab or download it.
 */
export function ViewResumeButton({
  variant = "glass",
  size = "pill",
  className,
  iconOnly = false,
}: Pick<ButtonProps, "variant" | "size" | "className"> & { iconOnly?: boolean }) {
  const props = { variant, size, ...(className ? { className } : {}) };
  if (!profile.resumeUrl) {
    return (
      <Button
        type="button"
        {...props}
        aria-label={iconOnly ? "View resume" : undefined}
        title={iconOnly ? "View resume" : undefined}
        onClick={notifyMissingResume}
      >
        <Eye aria-hidden />
        {iconOnly ? null : "View Resume"}
      </Button>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          {...props}
          aria-label={iconOnly ? "View resume" : undefined}
          title={iconOnly ? "View resume" : undefined}
        >
          <Eye aria-hidden />
          {iconOnly ? null : "View Resume"}
        </Button>
      </DialogTrigger>
      <DialogContent className="flex h-[88vh] w-[calc(100vw-2rem)] max-w-4xl flex-col gap-3 rounded-3xl border border-hairline bg-card p-4 text-card-foreground shadow-2xl sm:p-6">
        <DialogHeader className="flex-row items-center justify-between gap-3 space-y-0 pr-8">
          <DialogTitle className="truncate font-display text-base font-semibold sm:text-lg">
            Resume — {profile.shortName}
          </DialogTitle>
          <div className="flex shrink-0 items-center gap-2">
            <Button asChild variant="glass" size="pillSm">
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                <ExternalLink aria-hidden />
                <span className="hidden sm:inline">Open in tab</span>
              </a>
            </Button>
            <Button asChild variant="brand" size="pillSm">
              <a href={profile.resumeUrl} download={RESUME_FILENAME}>
                <Download aria-hidden />
                <span className="hidden sm:inline">Download</span>
              </a>
            </Button>
          </div>
        </DialogHeader>
        <div className="min-h-0 flex-1 overflow-hidden rounded-2xl border border-hairline bg-background">
          <iframe
            src={`${profile.resumeUrl}#navpanes=0&view=FitH`}
            title={`Resume of ${profile.name}`}
            className="h-full w-full"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
