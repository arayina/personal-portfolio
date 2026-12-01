import { useTranslation } from "react-i18next";

import type { Project } from "@/data/projects";
import { ProjectItemGrid } from "./ProjectPrimitives";

interface ProjectArchitectureProps {
  project: Project;
}

export default function ProjectArchitecture({
  project,
}: ProjectArchitectureProps) {
  const { t } = useTranslation();
  return (
    <ProjectItemGrid
      title={t("projectDetails.tabs.architecture")}
      items={project.architecture}
      emptyText={t("projectDetails.detailsSoon")}
    />
  );
}
