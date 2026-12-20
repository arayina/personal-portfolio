import {
  ArrowRight,
  BrainCircuit,
  Database,
  Layers3,
  Mail,
  Server,
  Sparkles,
} from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import ProjectCard from "@/components/projects/ProjectCard";
import {
  AmbientAura,
  Reveal,
  SectionHeading,
} from "@/components/shared/MotionPrimitives";
import { SkillsMatrix } from "@/components/shared/SkillsMatrix";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { coreTechStack } from "@/data/skills";

const featuredProjects = projects.filter((project) => project.featured);

const capabilityKeys = [
  { key: "frontend", icon: Layers3 },
  { key: "backend", icon: Server },
  { key: "data", icon: Database },
  { key: "ai", icon: BrainCircuit },
] as const;

const principleKeys = [
  "maintainability",
  "scalability",
  "reusableArchitecture",
  "performance",
  "productionReadiness",
  "continuousLearning",
] as const;

const heroMetrics = [
  { key: "experience" },
  { key: "architecture" },
  { key: "focus" },
] as const;

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="relative overflow-hidden">
      <AmbientAura withGrid />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/75 px-3.5 py-1.5 text-xs text-muted-foreground shadow-xs backdrop-blur-md">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{t("home.status")}</span>
            </div>

            <p className="eyebrow mt-7">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              {t("home.eyebrow")}
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[3.65rem]">
              {t("home.heroTitle")}
              <span className="mt-1.5 block bg-linear-to-r from-foreground via-brand to-violet-500 bg-clip-text text-transparent">
                {t("home.heroTitleAccent")}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              {t("home.heroDescription")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "h-11 rounded-xl bg-foreground px-5 text-background shadow-[0_14px_30px_-14px_color-mix(in_srgb,var(--brand)_60%,transparent)] transition-all hover:bg-foreground/90 hover:-translate-y-0.5",
                })}
              >
                {t("home.exploreProjects")}
                <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>

              <Link
                to="/resume"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "h-11 rounded-xl border-border bg-card/85 px-5 text-foreground backdrop-blur hover:border-brand/40 hover:bg-muted",
                })}
              >
                {t("home.viewResume")}
              </Link>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "h-11 rounded-xl border-border bg-card/85 px-4 text-foreground backdrop-blur hover:border-brand/40 hover:bg-muted",
                })}
              >
                <SiGithub className="me-2 h-4 w-4" aria-hidden="true" />
                {t("home.github")}
              </a>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-3 border-t border-border/70 pt-6">
              {heroMetrics.map((metric) => (
                <div key={metric.key} className="min-w-0">
                  <p className="font-mono text-base font-semibold tracking-tight text-foreground sm:text-lg">
                    {t(`home.metrics.${metric.key}Value`)}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {t(`home.metrics.${metric.key}Label`)}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2.5rem] bg-linear-to-br from-brand/20 via-violet-500/12 to-emerald-500/10 blur-3xl"
            />

            <div className="relative">
              <SpotlightCard className="p-2 shadow-2xl">
                <div className="flex items-center justify-between border-b border-border/70 px-3 pb-2 pt-1">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                  </div>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    arayina.workspace
                  </span>
                  <span className="h-2 w-2 rounded-full bg-emerald-500/80" aria-hidden="true" />
                </div>

                <div className="relative mt-2 overflow-hidden rounded-2xl border border-border/60 bg-muted">
                  <img
                    src={profile.heroImage}
                    alt={t("home.heroImageAlt")}
                    width={1280}
                    height={720}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="aspect-video h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent"
                  />
                </div>
              </SpotlightCard>

              <div className="absolute -bottom-3 -start-2 hidden items-center gap-2 rounded-2xl border border-border bg-card/95 px-4 py-2.5 text-xs shadow-xl backdrop-blur sm:flex">
                <Sparkles className="h-4 w-4 text-violet-500 dark:text-violet-400" aria-hidden="true" />
                <span className="font-mono font-medium text-foreground">React · Python · FastAPI · AI</span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-1.5 lg:justify-end">
              {coreTechStack.map((tech) => (
                <Badge
                  key={tech}
                  variant="outline"
                  className="rounded-full border-border/80 bg-card/75 px-3 py-1 font-mono text-[11px] font-normal text-muted-foreground backdrop-blur"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Engineering Capabilities Strip */}
        <div className="mt-16 lg:mt-20">
          <div className="mb-5 flex items-center gap-3">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {t("home.engineeringStack")}
            </span>
            <div className="h-px flex-1 bg-border" aria-hidden="true" />
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilityKeys.map(({ key, icon: Icon }, index) => (
              <Reveal key={key} delay={index * 0.05} className="h-full">
                <SpotlightCard className="group flex h-full flex-col gap-3 rounded-2xl p-5 hover:-translate-y-0.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand transition-colors group-hover:bg-brand/15">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h2 className="text-sm font-semibold text-foreground">
                    {t(`home.capabilities.${key}.title`)}
                  </h2>
                  <p className="text-xs leading-5 text-muted-foreground">
                    {t(`home.capabilities.${key}.description`)}
                  </p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Bento Grid */}
      <section className="relative border-y border-border bg-muted/35">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow={t("home.selectedWork")}
            title={t("home.projectsTitle")}
            description={t("home.projectsDescription")}
            action={
              <Link
                to="/projects"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "h-11 shrink-0 rounded-xl border-border bg-card px-5 text-foreground hover:border-brand/40 hover:bg-background",
                })}
              >
                {t("home.viewAllProjects")}
                <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                featured={index === 0}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Technical Skills Matrix */}
      <section className="relative mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow={t("home.skillsEyebrow")}
          title={t("home.skillsTitle")}
        />
        <div className="mt-10">
          <SkillsMatrix compact />
        </div>
      </section>

      {/* Engineering Principles & Current Focus */}
      <section className="relative border-t border-border bg-muted/25">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
            <Reveal>
              <p className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                {t("home.howIWork")}
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
                {t("home.engineeringBeyondUi")}
              </h2>

              <p className="mt-5 text-base leading-8 text-muted-foreground">
                {t("home.positioning")}
              </p>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-2">
              {principleKeys.map((key, index) => (
                <Reveal key={key} delay={index * 0.04}>
                  <SpotlightCard className="flex items-center justify-between gap-3 rounded-2xl px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                      <span className="text-sm font-medium text-foreground">
                        {t(`home.principles.${key}`)}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Current AI Focus + Collaboration CTA */}
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <SpotlightCard className="flex h-full flex-col justify-between p-7 sm:p-9">
                <div>
                  <p className="eyebrow">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-500" aria-hidden="true" />
                    {t("home.currentFocus")}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-foreground">
                    {t("home.aiTitle")}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {t("home.aiDescription")}
                  </p>
                </div>

                <div className="mt-7">
                  <Link
                    to="/projects/rag"
                    className={buttonVariants({
                      variant: "outline",
                      size: "lg",
                      className:
                        "h-10 rounded-xl border-border bg-background/80 px-4 text-foreground hover:border-brand/40 hover:bg-muted",
                    })}
                  >
                    {t("home.exploreAiWork")}
                    <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.08}>
              <SpotlightCard className="flex h-full flex-col justify-between bg-linear-to-br from-brand/10 via-card/90 to-violet-500/8 p-7 sm:p-9">
                <div>
                  <p className="eyebrow">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    {t("home.ctaBand.eyebrow")}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-foreground">
                    {t("home.ctaBand.title")}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {t("home.ctaBand.description")}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    className={buttonVariants({
                      size: "lg",
                      className:
                        "h-10 rounded-xl bg-foreground px-4 text-background hover:bg-foreground/90",
                    })}
                  >
                    <Mail className="me-2 h-4 w-4" aria-hidden="true" />
                    {t("home.ctaBand.primary")}
                  </Link>
                  <Link
                    to="/resume"
                    className={buttonVariants({
                      variant: "outline",
                      size: "lg",
                      className:
                        "h-10 rounded-xl border-border bg-background/80 px-4 text-foreground hover:border-brand/40 hover:bg-muted",
                    })}
                  >
                    {t("home.ctaBand.secondary")}
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
