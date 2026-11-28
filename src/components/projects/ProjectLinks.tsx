import { ExternalLink } from "lucide-react";
import { SiGithub as Github } from "@icons-pack/react-simple-icons";
import { useTranslation } from "react-i18next";

import { buttonVariants } from "@/components/ui/button";
import type { Project } from "@/data/projects";

interface ProjectLinksProps {
    project: Project;
}

export default function ProjectLinks({ project }: ProjectLinksProps) {
    const { t } = useTranslation();
    const hasRepositories = Boolean(project.repositories?.length);
    const hasLiveDemo = Boolean(project.liveDemo);

    if (!hasRepositories && !hasLiveDemo) {
        return null;
    }

    const linkClass = buttonVariants({
        variant: "outline",
        className: "h-10 rounded-xl border-border bg-card px-4 text-foreground hover:bg-muted",
    });

    return (
        <>
            {project.repositories?.map((repository) => (
                <a
                    key={repository.url}
                    href={repository.url}
                    target="_blank"
                    rel="noreferrer"
                    className={linkClass}
                >
                    <Github className="me-2 h-4 w-4" aria-hidden="true" />
                    {repository.label === "Frontend"
                        ? t("projectDetails.links.frontend")
                        : repository.label === "Backend"
                          ? t("projectDetails.links.backend")
                          : repository.label === "Windows Version"
                            ? t("projectDetails.links.windowsVersion")
                            : repository.label}
                </a>
            ))}

            {project.liveDemo && (
                <a href={project.liveDemo} target="_blank" rel="noreferrer" className={linkClass}>
                    <ExternalLink className="me-2 h-4 w-4" aria-hidden="true" />
                    {t("projectDetails.links.liveDemo")}
                </a>
            )}
        </>
    );
}
