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
