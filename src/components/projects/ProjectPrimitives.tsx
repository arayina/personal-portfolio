import type { LucideIcon } from "lucide-react";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { cn } from "@/lib/utils";

interface ProjectItemGridProps {
  title: string;
  items: string[];
  emptyText: string;
}

/** Shared 2-column checklist grid used across ProjectDetails tabs. */
export function ProjectItemGrid({ title, items, emptyText }: ProjectItemGridProps) {
  return (
    <SpotlightCard className="p-6 sm:p-7">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>

      {items.length > 0 ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {items.map((item, index) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-border/75 bg-muted/45 px-4 py-3.5 text-sm leading-6 text-muted-foreground transition-colors hover:border-brand/25 hover:text-foreground"
            >
              <span className="mt-0.5 font-mono text-[11px] text-brand/80">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-5 text-sm text-muted-foreground/70">{emptyText}</p>
      )}
    </SpotlightCard>
  );
}

interface ProjectNarrativeCardProps {
  icon: LucideIcon;
  iconTone?: string;
  title: string;
  body: string;
}

/** Shared icon + narrative card for Role, Scope, Problem, and Solution blocks. */
export function ProjectNarrativeCard({
  icon: Icon,
  iconTone = "bg-brand/10 text-brand border-brand/20",
  title,
  body,
}: ProjectNarrativeCardProps) {
  return (
    <SpotlightCard className="h-full p-6 sm:p-7">
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border",
            iconTone,
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      </div>

      <p className="mt-5 text-sm leading-7 text-muted-foreground">{body}</p>
    </SpotlightCard>
  );
}
