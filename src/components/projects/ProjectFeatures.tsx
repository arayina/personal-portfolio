import { useTranslation } from "react-i18next";

import type { Project } from "@/data/projects";
import { ProjectItemGrid } from "./ProjectPrimitives";

interface ProjectFeaturesProps {
  project: Project;
}

export default function ProjectFeatures({ project }: ProjectFeaturesProps) {
  const { t } = useTranslation();
  return (
    <ProjectItemGrid
      title={t("projectDetails.features")}
      items={project.features}
      emptyText={t("projectDetails.detailsSoon")}
    />
  );
}
