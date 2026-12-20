<<<<<<< HEAD
import { useState } from "react";
import { ArrowRight } from "lucide-react";
=======
import { ArrowRight, BrainCircuit, ExternalLink, Layers3 } from "lucide-react";
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
import { SiGithub } from "@icons-pack/react-simple-icons";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { Reveal } from "@/components/shared/MotionPrimitives";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
<<<<<<< HEAD
import { cn } from "@/lib/utils";

=======
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
import type { Project } from "@/data/projects";
import { getLocalizedProject } from "@/i18n/projectTranslations";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  index?: number;
}

<<<<<<< HEAD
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
=======
export default function ProjectCard({
  project,
  featured = false,
  index = 0,
}: ProjectCardProps) {
  const { t, i18n } = useTranslation();
  const [imageLoaded, setImageLoaded] = useState(false);

  const localized = getLocalizedProject(
    project,
    i18n.resolvedLanguage ?? i18n.language,
  );
  const previewSrc = localized.thumbnail ?? localized.screenshots[0]?.src;

  const statusBadge =
    localized.status === "coming-soon"
      ? t("projects.badges.comingSoon")
      : localized.status === "demo"
        ? t("projects.badges.demo")
        : null;

  return (
    <Reveal
      delay={Math.min(index, 4) * 0.06}
      className={cn("h-full", featured && "lg:col-span-3")}
    >
      <SpotlightCard
        className={cn(
          "group flex h-full flex-col hover:-translate-y-1",
          featured && "lg:grid lg:grid-cols-[1.18fr_0.82fr]",
        )}
      >
        <Link
          to={`/projects/${localized.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className={cn(
            "relative block overflow-hidden border-b border-border bg-muted",
            featured
              ? "aspect-[16/10] lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-e"
              : "aspect-[16/9]",
          )}
        >
          {previewSrc ? (
            <>
              {!imageLoaded && (
                <div
                  className="absolute inset-0 animate-pulse bg-muted"
                  aria-hidden="true"
                />
              )}
              <img
                src={previewSrc}
                alt={t("projects.thumbnailAlt", { title: localized.title })}
                width={1280}
                height={720}
                loading={featured ? "eager" : "lazy"}
                decoding="async"
                onLoad={() => setImageLoaded(true)}
                className="img-fade h-full w-full object-cover object-top group-hover:scale-[1.03]"
                data-loaded={imageLoaded}
              />
            </>
          ) : (
            <div className="bento-grid-backdrop absolute inset-0 flex items-center justify-center bg-linear-to-br from-brand/12 via-violet-500/8 to-transparent">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-brand/25 bg-card/85 text-brand shadow-lg backdrop-blur">
                {localized.category.includes("AI") ? (
                  <BrainCircuit className="h-7 w-7" aria-hidden="true" />
                ) : (
                  <Layers3 className="h-7 w-7" aria-hidden="true" />
                )}
              </div>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/45 via-black/5 to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-75" />

          <div className="absolute inset-x-4 top-4 flex flex-wrap items-start justify-between gap-2">
            <Badge className="border border-border/80 bg-background/85 font-mono text-[11px] font-medium text-foreground backdrop-blur-md">
              {localized.category}
            </Badge>

            {featured ? (
              <Badge className="border border-brand/35 bg-brand/15 font-mono text-[11px] font-medium text-brand backdrop-blur-md">
                {t("projects.flagship")}
              </Badge>
            ) : (
              statusBadge && (
                <Badge className="border border-brand/30 bg-brand/15 font-mono text-[11px] font-medium text-brand backdrop-blur-md">
                  {statusBadge}
                </Badge>
              )
            )}
          </div>
        </Link>

        <div className={cn("flex flex-1 flex-col", featured ? "p-6 sm:p-8" : "p-6")}>
          <div className="flex-1">
            <h3
              className={cn(
                "font-semibold tracking-tight text-foreground",
                featured ? "text-xl sm:text-2xl" : "text-lg sm:text-xl",
              )}
            >
              {localized.title}
            </h3>

            <p className="mt-2 text-sm font-medium text-brand">
              {localized.tagline}
            </p>

            <p
              className={cn(
                "mt-3 text-sm leading-6 text-muted-foreground",
                featured ? "line-clamp-4 sm:line-clamp-5" : "line-clamp-3",
              )}
            >
              {localized.description}
            </p>

            {featured && localized.caseStudy?.highlights && (
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {localized.caseStudy.highlights.slice(0, 4).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 flex flex-wrap gap-1.5">
              {localized.technologies
                .slice(0, featured ? 7 : 5)
                .map((technology) => (
                  <Badge
                    key={technology}
                    variant="outline"
                    className="rounded-lg border-border/80 bg-muted/55 px-2.5 py-0.5 font-mono text-[11px] font-normal text-muted-foreground"
                  >
                    {technology}
                  </Badge>
                ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 pt-1">
            <Link
              to={`/projects/${localized.slug}`}
              className={buttonVariants({
                className:
                  "h-10 flex-1 rounded-xl bg-foreground text-background transition-transform duration-200 hover:bg-foreground/90 active:scale-[0.99]",
              })}
            >
              {t("projects.explore")}
              <ArrowRight
                className="ms-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            {localized.github && (
              <a
                href={localized.github}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/70 text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none"
                aria-label={t("projects.githubAria", { title: localized.title })}
              >
                <SiGithub className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            {localized.liveDemo && (
              <a
                href={localized.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/70 text-muted-foreground transition-colors hover:border-brand/40 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:outline-none"
                aria-label={t("projectDetails.links.liveDemo")}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </SpotlightCard>
    </Reveal>
  );
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
}
