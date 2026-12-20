import { Layers3 } from "lucide-react";
import { useTranslation } from "react-i18next";

import type { Project } from "@/data/projects";
import { ProjectNarrativeCard } from "./ProjectPrimitives";

interface ProjectScopeProps {
  project: Project;
}

export default function ProjectScope({ project }: ProjectScopeProps) {
  const { t } = useTranslation();
  if (!project.scope) return null;

<<<<<<< HEAD
    return (
        <Card className="rounded-3xl border-border bg-card">
            <CardContent className="p-6 sm:p-7">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-600 dark:text-violet-400">
                        <Layers3 className="h-5 w-5" />
                    </div>

                    <h2 className="text-xl font-semibold text-foreground">
                        {t("projectDetails.scope")}
                    </h2>
                </div>

                <p className="mt-5 text-sm leading-7 text-muted-foreground">
                    {project.scope}
                </p>
            </CardContent>
        </Card>
    );
}
=======
  return (
    <ProjectNarrativeCard
      icon={Layers3}
      iconTone="border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400"
      title={t("projectDetails.scope")}
      body={project.scope}
    />
  );
}
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
