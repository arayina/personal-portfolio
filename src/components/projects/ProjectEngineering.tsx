import { useTranslation } from "react-i18next";

import type { Project } from "@/data/projects";
import { ProjectItemGrid } from "./ProjectPrimitives";

interface ProjectEngineeringProps {
  project: Project;
}

export default function ProjectEngineering({
  project,
}: ProjectEngineeringProps) {
  const { t } = useTranslation();
  return (
    <ProjectItemGrid
      title={t("projectDetails.engineering")}
      items={project.engineeringDecisions}
      emptyText={t("projectDetails.detailsSoon")}
    />
  );
}
