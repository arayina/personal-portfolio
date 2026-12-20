import { Download, ExternalLink, FileText } from "lucide-react";
import { SiGithub as Github } from "@icons-pack/react-simple-icons";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { AmbientAura } from "@/components/shared/MotionPrimitives";
import { SkillsMatrix } from "@/components/shared/SkillsMatrix";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { buttonVariants } from "@/components/ui/button";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { getLocalizedProject } from "@/i18n/projectTranslations";

export default function Resume() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage ?? i18n.language;

  const selectedProjects = projects
    .filter((project) =>
      [
        "neco",
        "pomodoro",
        "ketabdaneh",
        "ketabdaneh-form",
        "ai-chat",
        "reqsender",
      ].includes(project.slug),
    )
    .map((project) => getLocalizedProject(project, language));

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientAura tone="brand" />

      <main className="relative mx-auto max-w-5xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="border-b border-border pb-10"
        >
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                {t("resume.eyebrow")}
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {profile.name}
              </h1>
              <p className="mt-3 text-lg text-foreground/85 sm:text-xl">
                {t("resume.title")}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
                {t("resume.summary")}
              </p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span>{t("resume.location")}</span>
                <a
                  className="font-mono text-xs transition-colors hover:text-brand sm:text-sm"
                  href={`mailto:${profile.email}`}
                  dir="ltr"
                >
                  {profile.email}
                </a>
                <a
                  className="font-mono text-xs transition-colors hover:text-brand sm:text-sm"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  dir="ltr"
                >
                  {profile.githubHandle}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 md:justify-end">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({
                  className:
                    "h-10 rounded-xl bg-foreground px-4 text-background hover:bg-foreground/90",
                })}
              >
                <ExternalLink className="me-2 h-4 w-4" aria-hidden="true" />
                {t("resume.viewPdf")}
              </a>
              <a
                href={profile.resumeUrl}
                download
                className={buttonVariants({
                  variant: "outline",
                  className:
                    "h-10 rounded-xl border-border bg-card px-4 text-foreground hover:border-brand/40 hover:bg-muted",
                })}
              >
                <Download className="me-2 h-4 w-4" aria-hidden="true" />
                {t("resume.download")}
              </a>
              <a
                href={profile.resumeDocxUrl}
                download
                className={buttonVariants({
                  variant: "outline",
                  className:
                    "h-10 rounded-xl border-border bg-card px-4 text-foreground hover:border-brand/40 hover:bg-muted",
                })}
              >
                <FileText className="me-2 h-4 w-4" aria-hidden="true" />
                {t("resume.wordDoc")}
              </a>
            </div>
          </div>
        </motion.header>

        <div className="grid gap-14 py-12">
          <section>
            <SectionTitle>{t("resume.sections.experience")}</SectionTitle>
            <div className="mt-7 space-y-7">
              {experiences.map((experience) => (
                <article
                  key={experience.company}
                  className="border-s border-border ps-5 sm:ps-6"
                >
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-foreground">
                        {t(`experience.roles.${experience.roleKey}`)}
                      </h3>
                      <p className="text-sm text-brand">{experience.company}</p>
                    </div>
                    <span
                      className="font-mono text-xs text-muted-foreground sm:text-sm"
                      dir="auto"
                    >
                      {t(`experience.periods.${experience.id}`, {
                        defaultValue: experience.period,
                      })}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                    {experience.highlightKeys.map((highlightKey) => (
                      <li key={highlightKey} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60"
                        />
                        <span>{t(`experience.highlights.${highlightKey}`)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>{t("resume.sections.skills")}</SectionTitle>
            <div className="mt-7">
              <SkillsMatrix compact />
            </div>
          </section>

          <section>
            <SectionTitle>{t("resume.sections.projects")}</SectionTitle>
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {selectedProjects.map((project) => (
                <SpotlightCard key={project.slug} className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-brand">
                        {project.category}
                      </p>
                      <h3 className="mt-2 text-lg font-medium text-foreground">
                        {project.title}
                      </h3>
                    </div>
                    <FileText
                      className="h-4 w-4 shrink-0 text-muted-foreground/60"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {project.tagline}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 6).map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-border/75 bg-muted/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-brand"
                    >
                      {t("resume.viewCaseStudy")}
                      <span aria-hidden="true" className="rtl:-scale-x-100">
                        →
                      </span>
                    </Link>
                    {project.repositories?.length
                      ? project.repositories.map((repository) => (
                          <a
                            key={repository.url}
                            href={repository.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            {repository.label === "Frontend"
                              ? t("projectDetails.links.frontend")
                              : repository.label === "Backend"
                                ? t("projectDetails.links.backend")
                                : repository.label}
                          </a>
                        ))
                      : project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            GitHub
                          </a>
                        )}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>{t("resume.sections.education")}</SectionTitle>
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              <Education
                degree="MSc"
                title={t("resume.education.msc.title")}
                institution={t("resume.education.msc.institution")}
              />
              <Education
                degree="BSc"
                title={t("resume.education.bsc.title")}
                institution={t("resume.education.bsc.institution")}
              />
            </div>
          </section>

          <section>
            <SectionTitle>{t("resume.sections.languages")}</SectionTitle>
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="rounded-xl border border-border bg-card/70 px-4 py-2 text-sm text-muted-foreground">
                {t("resume.english")}
              </span>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {children}
      </h2>
      <div className="h-px flex-1 bg-border" aria-hidden="true" />
    </div>
  );
}

function Education({
  degree,
  title,
  institution,
}: {
  degree: string;
  title: string;
  institution: string;
}) {
  return (
    <SpotlightCard className="rounded-2xl p-5 sm:p-6">
      <p className="font-mono text-xs font-medium uppercase tracking-wider text-brand">
        {degree}
      </p>
      <h3 className="mt-2 text-lg font-medium text-foreground">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{institution}</p>
    </SpotlightCard>
  );
}
