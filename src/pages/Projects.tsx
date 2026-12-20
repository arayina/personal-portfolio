import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import ProjectCard from "@/components/projects/ProjectCard";
import { AmbientAura, PageHeader } from "@/components/shared/MotionPrimitives";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type FilterKey = "all" | "enterprise" | "fullstack" | "ai";

const filterOptions: readonly FilterKey[] = [
  "all",
  "enterprise",
  "fullstack",
  "ai",
];

function matchesFilter(project: Project, filter: FilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "enterprise") return project.slug === "neco";
  if (filter === "fullstack") {
    return (
      project.slug === "pomodoro" ||
      project.slug === "ketabdaneh" ||
      project.slug === "ketabdaneh-form" ||
      project.slug === "reqsender"
    );
  }
  return project.slug === "ai-chat" || project.slug === "rag";
}

export default function Projects() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filteredProjects = useMemo(
    () => projects.filter((project) => matchesFilter(project, activeFilter)),
    [activeFilter],
  );

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientAura tone="brand" withGrid />

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8">
        <PageHeader
          eyebrow={t("projects.eyebrow")}
          title={t("projects.title")}
          description={t("projects.description")}
          aside={
            <span className="w-fit rounded-full border border-border bg-card/85 px-3.5 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur">
              {t("projects.count", { count: filteredProjects.length })}
            </span>
          }
        />

        <div
          role="tablist"
          aria-label={t("projects.title")}
          className="mt-8 inline-flex flex-wrap gap-1.5 rounded-2xl border border-border bg-card/75 p-1.5 backdrop-blur-md"
        >
          {filterOptions.map((filter) => {
            const selected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "relative rounded-xl px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
                  selected
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl border border-brand/30 bg-brand/12"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">
                  {t(`projects.filters.${filter}`)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              featured={activeFilter === "all" && index === 0}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
