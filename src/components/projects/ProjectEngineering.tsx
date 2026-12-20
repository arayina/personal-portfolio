import { useTranslation } from "react-i18next";

import type { Project } from "@/data/projects";
import { ProjectItemGrid } from "./ProjectPrimitives";

interface ProjectEngineeringProps {
  project: Project;
}

export default function ProjectEngineering({
  project,
}: ProjectEngineeringProps) {
<<<<<<< HEAD
    const { t } = useTranslation();
    return (
        <Card className="rounded-3xl border-border bg-card">
            <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-foreground">
                    {t("projectDetails.engineering")}
                </h2>

                {project.engineeringDecisions.length > 0 ? (
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {project.engineeringDecisions.map(
                            (item) => (
                                <div
                                    key={item}
                                    className="rounded-2xl border border-border/70 bg-muted/50 px-5 py-4 text-sm text-muted-foreground"
                                >
                                    {item}
                                </div>
                            ),
                        )}
                    </div>
                ) : (
                    <p className="mt-5 text-sm text-muted-foreground/70">
                        {t("projectDetails.detailsSoon")}
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
=======
  const { t } = useTranslation();
  return (
    <ProjectItemGrid
      title={t("projectDetails.engineering")}
      items={project.engineeringDecisions}
      emptyText={t("projectDetails.detailsSoon")}
    />
  );
}
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
