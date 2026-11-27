import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
    const { t } = useTranslation();

    // Show every project, including work that is still in progress.
    const visibleProjects = projects;

    return (
        <div className="relative min-h-screen overflow-hidden">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-brand/10 blur-[140px]"
            />

            <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8">
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                    <p className="eyebrow">{t("projects.eyebrow")}</p>

                    <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                            {t("projects.title")}
                        </h1>

                        <span className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
                            {t("projects.count", { count: visibleProjects.length })}
                        </span>
                    </div>

                    <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                        {t("projects.description")}
                    </p>
                </motion.div>

                <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 xl:grid-cols-3">
                    {visibleProjects.map((project) => (
                        <ProjectCard key={project.slug} project={project} />
                    ))}
                </div>
            </div>
        </div>
    );
}
