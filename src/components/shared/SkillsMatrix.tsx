import { BrainCircuit, Code2, Database, Server, Terminal } from "lucide-react";
import { useTranslation } from "react-i18next";

import { skillGroups, type SkillGroupKey } from "@/data/skills";
import { cn } from "@/lib/utils";
import { SpotlightCard } from "./SpotlightCard";
import { Reveal } from "./MotionPrimitives";

const groupIcons: Record<SkillGroupKey, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  data: Database,
  devops: Terminal,
  ai: BrainCircuit,
};

interface SkillsMatrixProps {
  compact?: boolean;
}

/** Bento-grid display of technical skills grouped by engineering domain. */
export function SkillsMatrix({ compact = false }: SkillsMatrixProps) {
  const { t } = useTranslation();

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
      {skillGroups.map((group, index) => {
        const Icon = groupIcons[group.key];
        const spanClass =
          index < 2 ? "lg:col-span-3" : "lg:col-span-2";

        return (
          <Reveal
            key={group.key}
            delay={index * 0.05}
            className={cn("h-full", spanClass)}
          >
            <SpotlightCard className={cn("flex h-full flex-col", compact ? "p-5" : "p-6")}>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border",
                      group.accent,
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {t(`resume.skillGroups.${group.key}`)}
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-muted-foreground/70">
                  {String(group.skills.length).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-border/80 bg-muted/55 px-2.5 py-1 font-mono text-[11.5px] text-muted-foreground transition-colors hover:border-brand/35 hover:text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        );
      })}
    </div>
  );
}
