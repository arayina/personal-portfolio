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

  return (
    <ProjectNarrativeCard
      icon={UserRound}
      title={t("projectDetails.role")}
      body={project.role}
    />
  );
}
