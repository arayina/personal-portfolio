import { useTranslation } from "react-i18next";

import { SpotlightCard } from "@/components/shared/SpotlightCard";
import type { Project } from "@/data/projects";

interface ProjectChallengesProps {
  project: Project;
}

export default function ProjectChallenges({ project }: ProjectChallengesProps) {
  const { t } = useTranslation();

  return (
    <SpotlightCard className="p-6 sm:p-7">
      <h2 className="text-xl font-semibold text-foreground">
        {t("projectDetails.challenges")}
      </h2>

      {project.challenges.length > 0 ? (
        <div className="mt-5 space-y-3">
          {project.challenges.map((challenge, index) => (
            <div
              key={challenge}
              className="flex items-start gap-3 rounded-2xl border border-border/75 bg-muted/50 px-5 py-4 text-sm leading-6 text-muted-foreground"
            >
              <span className="mt-0.5 font-mono text-xs text-brand/80">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{challenge}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-5 text-sm text-muted-foreground/70">
          {t("projectDetails.challengesSoon")}
        </p>
      )}
    </SpotlightCard>
  );
}
