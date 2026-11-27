import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { Project } from "@/data/projects";

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    const { t } = useTranslation();
    const [imageLoaded, setImageLoaded] = useState(false);

    const badge =
        project.status === "coming-soon"
            ? t("projects.badges.comingSoon")
            : project.status === "demo"
              ? t("projects.badges.demo")
              : null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="h-full"
        >
            <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl">
                <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-muted">
                    {project.thumbnail ? (
                        <>
                            {!imageLoaded && (
                                <div className="absolute inset-0 animate-pulse bg-muted" aria-hidden="true" />
                            )}
                            <img
                                src={project.thumbnail}
                                alt={t("projects.thumbnailAlt", { title: project.title })}
                                width={1280}
                                height={720}
                                loading="lazy"
                                decoding="async"
                                onLoad={() => setImageLoaded(true)}
                                className={cn(
                                    "img-fade h-full w-full object-cover group-hover:scale-[1.03]",
                                )}
                                data-loaded={imageLoaded}
                            />
                        </>
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand/10 via-violet-500/5 to-transparent">
                            <span className="text-4xl opacity-60" aria-hidden="true">
                                {project.category.includes("AI") ? "🤖" : "🧩"}
                            </span>
                        </div>
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
                        <Badge className="border border-border bg-background/85 text-xs font-medium text-foreground backdrop-blur">
                            {project.category}
                        </Badge>

                        {badge && (
                            <Badge className="border border-brand/30 bg-brand/15 text-xs font-medium text-brand backdrop-blur">
                                {badge}
                            </Badge>
                        )}
                    </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                            {project.title}
                        </h3>

                        <p className="mt-2 text-sm font-medium text-brand">
                            {project.tagline}
                        </p>

                        <p className="mt-3 line-clamp-4 text-sm leading-6 text-muted-foreground">
                            {project.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {project.technologies.slice(0, 5).map((technology) => (
                                <Badge
                                    key={technology}
                                    variant="outline"
                                    className="border-border bg-muted/60 text-xs font-normal text-muted-foreground"
                                >
                                    {technology}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    <div className="mt-6 flex gap-2">
                        <Link
                            to={`/projects/${project.slug}`}
                            className={buttonVariants({
                                className:
                                    "h-10 flex-1 rounded-xl bg-foreground text-background hover:bg-foreground/90",
                            })}
                        >
                            {t("projects.explore")}
                            <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                        </Link>

                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noreferrer"
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none"
                                aria-label={t("projects.githubAria", { title: project.title })}
                            >
                                <SiGithub className="h-4 w-4" aria-hidden="true" />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
