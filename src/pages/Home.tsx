import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Database,
  Layers3,
  Server,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { useTranslation } from "react-i18next";

const featuredProjects = projects.filter((project) => project.featured);

const techStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "NestJS",
  "FastAPI",
  "PostgreSQL",
  "Docker",
  "AI / LLM",
];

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

const gridBackdrop = {
  backgroundImage:
    "linear-gradient(color-mix(in srgb, var(--foreground) 7%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--foreground) 7%, transparent) 1px, transparent 1px)",
  backgroundSize: "56px 56px",
  maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent 78%)",
  WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent 78%)",
};

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60" style={gridBackdrop} />

      <section className="relative mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {t("home.status")}
            </div>

            <p className="eyebrow mt-7">{t("home.eyebrow")}</p>

            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl">
              {t("home.heroTitle")}
              <span className="mt-1 block bg-linear-to-r from-foreground via-brand to-violet-500 bg-clip-text text-transparent">
                {t("home.heroTitleAccent")}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              {t("home.heroDescription")}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "h-11 rounded-xl bg-foreground px-5 text-background hover:bg-foreground/90",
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
                  className: "h-11 rounded-xl border-border bg-card px-5 text-foreground hover:bg-muted",
                })}
              >
                {t("home.viewResume")}
              </Link>

              <a
                href="https://github.com/mistrs2p"
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "h-11 rounded-xl border-border bg-card px-5 text-foreground hover:bg-muted",
                })}
              >
                <SiGithub className="me-2 h-4 w-4" aria-hidden="true" />
                {t("home.github")}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <Badge
                  key={tech}
                  variant="outline"
                  className="rounded-full border-border bg-card/60 px-3 py-1.5 text-xs font-normal text-muted-foreground"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative w-full"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2.5rem] bg-linear-to-br from-brand/20 via-violet-500/10 to-transparent blur-3xl"
            />

            <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-1.5 shadow-2xl">
              <div className="relative overflow-hidden rounded-[1.25rem]">
                <img
                  src="/projects/hero/arayina-hero.png"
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
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-transparent"
                />
              </div>
            </div>

            <div className="absolute -bottom-4 -start-2 hidden items-center gap-2 rounded-2xl border border-border bg-card/95 px-4 py-2.5 text-xs shadow-lg backdrop-blur sm:flex">
              <Sparkles className="h-4 w-4 text-violet-500 dark:text-violet-400" aria-hidden="true" />
              <span className="font-medium text-foreground">React · Node · Postgres</span>
            </div>
          </motion.div>
        </div>

        <div className="mt-16">
          <div className="mb-5 flex items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {t("home.engineeringStack")}
            </span>
            <div className="h-px flex-1 bg-border" aria-hidden="true" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {capabilityKeys.map(({ key, icon: Icon }) => (
              <div
                key={key}
                className="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-card/70 p-5 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand/15">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="text-sm font-semibold text-foreground">
                  {t(`home.capabilities.${key}.title`)}
                </h3>
                <p className="text-xs leading-5 text-muted-foreground">
                  {t(`home.capabilities.${key}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="mt-14 flex justify-center text-muted-foreground/60">
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </div>
      </section>

      {/* Featured Projects */}
      <section className="relative border-y border-border bg-muted/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">{t("home.selectedWork")}</p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {t("home.projectsTitle")}
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                {t("home.projectsDescription")}
              </p>
            </div>

            <Link
              to="/projects"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "h-11 shrink-0 rounded-xl border-border bg-card text-foreground hover:bg-background",
              })}
            >
              {t("home.viewAllProjects")}
            </Link>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {featuredProjects.slice(0, 3).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* About / Positioning */}
      <section className="relative mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="eyebrow">{t("home.howIWork")}</p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
              {t("home.engineeringBeyondUi")}
            </h2>
          </div>

          <div className="max-w-3xl">
            <p className="text-base leading-8 text-muted-foreground sm:text-lg">
              {t("home.positioning")}
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {principleKeys.map((key) => (
                <div
                  key={key}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card/70 px-5 py-4 text-sm text-foreground transition-colors hover:border-brand/30"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  {t(`home.principles.${key}`)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Current Focus */}
      <section className="border-t border-border bg-linear-to-b from-brand/5 to-transparent">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card/80 p-8 backdrop-blur-xl sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -end-20 -top-20 h-64 w-64 rounded-full bg-brand/10 blur-3xl"
            />

            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="eyebrow">{t("home.currentFocus")}</p>

                <h2 className="mt-3 text-3xl font-semibold text-foreground">
                  {t("home.aiTitle")}
                </h2>

                <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
                  {t("home.aiDescription")}
                </p>
              </div>

              <Link
                to="/projects/rag"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "h-11 rounded-xl border-border bg-background text-foreground hover:bg-muted",
                })}
              >
                {t("home.exploreAiWork")}
                <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
