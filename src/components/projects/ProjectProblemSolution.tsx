import { Lightbulb, TriangleAlert } from "lucide-react";
import { useTranslation } from "react-i18next";

import type { Project } from "@/data/projects";
import { ProjectNarrativeCard } from "./ProjectPrimitives";

interface ProjectProblemSolutionProps {
  project: Project;
}

export default function ProjectProblemSolution({
  project,
}: ProjectProblemSolutionProps) {
  const { t } = useTranslation();
  const hasProblem = Boolean(project.problem);
  const hasSolution = Boolean(project.solution);

  if (!hasProblem && !hasSolution) return null;

<<<<<<< HEAD
    return (
        <div className="grid gap-6 lg:grid-cols-2">
            {hasProblem && (
                <Card className="rounded-3xl border-border bg-card">
                    <CardContent className="p-6 sm:p-7">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-600 dark:text-amber-400">
                                <TriangleAlert className="h-5 w-5" />
                            </div>

                            <h2 className="text-xl font-semibold text-foreground">
                                {t("projectDetails.problem")}
                            </h2>
                        </div>

                        <p className="mt-5 text-sm leading-7 text-muted-foreground">
                            {project.problem}
                        </p>
                    </CardContent>
                </Card>
            )}

            {hasSolution && (
                <Card className="rounded-3xl border-border bg-card">
                    <CardContent className="p-6 sm:p-7">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-600 dark:text-emerald-400">
                                <Lightbulb className="h-5 w-5" />
                            </div>

                            <h2 className="text-xl font-semibold text-foreground">
                                {t("projectDetails.approach")}
                            </h2>
                        </div>

                        <p className="mt-5 text-sm leading-7 text-muted-foreground">
                            {project.solution}
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
=======
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {hasProblem && project.problem && (
        <ProjectNarrativeCard
          icon={TriangleAlert}
          iconTone="border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400"
          title={t("projectDetails.problem")}
          body={project.problem}
        />
      )}

      {hasSolution && project.solution && (
        <ProjectNarrativeCard
          icon={Lightbulb}
          iconTone="border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          title={t("projectDetails.approach")}
          body={project.solution}
        />
      )}
    </div>
  );
}
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
