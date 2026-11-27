import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/projects";
import ProjectLinks from "./ProjectLinks";

interface ProjectHeroProps {
    project: Project;
}

export default function ProjectHero({ project }: ProjectHeroProps) {
    const { t } = useTranslation();

    return (
        <>
            <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-lg text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                {t("projectDetails.backToProjects")}
            </Link>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-9"
            >
                <Badge
                    variant="outline"
                    className="border border-brand/25 bg-brand/10 text-xs font-medium text-brand"
                >
                    {project.category}
                </Badge>

                <h1 className="mt-5 max-w-4xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                    {project.title}
                </h1>

                <p className="mt-3 text-lg text-brand sm:text-xl">{project.tagline}</p>

                <p className="mt-5 max-w-3xl text-sm leading-8 text-muted-foreground sm:text-base">
                    {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                        <Badge
                            key={technology}
                            variant="outline"
                            className="border-border bg-muted/60 text-xs font-normal text-muted-foreground"
                        >
                            {technology}
                        </Badge>
                    ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                    <ProjectLinks project={project} />
                </div>
            </motion.div>
        </>
    );
}
