import { UserRound } from "lucide-react";
import { useTranslation } from "react-i18next";

import type { Project } from "@/data/projects";
import { ProjectNarrativeCard } from "./ProjectPrimitives";

interface ProjectRoleProps {
  project: Project;
}

export default function ProjectRole({ project }: ProjectRoleProps) {
  const { t } = useTranslation();
  if (!project.role) return null;

<<<<<<< HEAD
    return (
        <Card className="rounded-3xl border-border bg-card">
            <CardContent className="p-6 sm:p-7">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                        <UserRound className="h-5 w-5" />
                    </div>

                    <h2 className="text-xl font-semibold text-foreground">
                        {t("projectDetails.role")}
                    </h2>
                </div>

                <p className="mt-5 text-sm leading-7 text-muted-foreground">
                    {project.role}
                </p>
            </CardContent>
        </Card>
    );
}
=======
  return (
    <ProjectNarrativeCard
      icon={UserRound}
      title={t("projectDetails.role")}
      body={project.role}
    />
  );
}
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
