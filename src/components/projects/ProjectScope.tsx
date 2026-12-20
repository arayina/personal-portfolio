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

  return (
    <ProjectNarrativeCard
      icon={Layers3}
      iconTone="border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400"
      title={t("projectDetails.scope")}
      body={project.scope}
    />
  );
}
