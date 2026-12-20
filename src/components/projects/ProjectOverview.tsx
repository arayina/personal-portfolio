import { useTranslation } from "react-i18next";

import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/projects";

interface ProjectOverviewProps {
  project: Project;
}

export default function ProjectOverview({ project }: ProjectOverviewProps) {
  const { t } = useTranslation();

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <SpotlightCard className="p-6 sm:p-7">
        <h2 className="text-xl font-semibold text-foreground">
          {t("projectDetails.overview.title")}
        </h2>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          {project.description}
        </p>
      </SpotlightCard>

      <SpotlightCard className="p-6 sm:p-7">
        <h2 className="text-xl font-semibold text-foreground">
          {t("projectDetails.overview.status")}
        </h2>
        <div className="mt-4">
          <Badge variant="secondary" className="font-mono text-xs">
            {project.status}
          </Badge>
        </div>
      </SpotlightCard>
    </div>
  );
}
