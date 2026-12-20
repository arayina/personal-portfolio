import { useTranslation } from "react-i18next";

import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/projects";

interface ProjectOverviewProps {
  project: Project;
}

<<<<<<< HEAD
export default function ProjectOverview({
    project,
}: ProjectOverviewProps) {
    const { t } = useTranslation();
    return (
        <div className="grid gap-6 lg:grid-cols-2">
            <Card className="rounded-3xl border-border bg-card">
                <CardContent className="p-6">
                    <h2 className="text-xl font-semibold text-foreground">
                        {t("projectDetails.overview.title")}
                    </h2>

                    <p className="mt-4 leading-7 text-muted-foreground">
                        {project.description}
                    </p>
                </CardContent>
            </Card>

            <Card className="rounded-3xl border-border bg-card">
                <CardContent className="p-6">
                    <h2 className="text-xl font-semibold text-foreground">
                        {t("projectDetails.overview.status")}
                    </h2>

                    <div className="mt-4">
                        <Badge variant="secondary">
                            {project.status}
                        </Badge>
                    </div>
                </CardContent>
            </Card>
=======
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
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
        </div>
      </SpotlightCard>
    </div>
  );
}
