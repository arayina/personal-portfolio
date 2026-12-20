import { Download, ExternalLink, FileText } from "lucide-react";
import { SiGithub as Github } from "@icons-pack/react-simple-icons";
import { motion } from "motion/react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
<<<<<<< HEAD

=======
import { Link } from "react-router";

import { AmbientAura } from "@/components/shared/MotionPrimitives";
import { SkillsMatrix } from "@/components/shared/SkillsMatrix";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
import { buttonVariants } from "@/components/ui/button";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
<<<<<<< HEAD

const resumeUrl = "/resume/Arayina.pdf";
const resumeDocxUrl = "/resume/Arayina.docx";

const skillGroups = [
  {
    key: "frontend",
    skills: ["React", "Next.js", "Vue.js", "Vite", "TypeScript", "JavaScript", "Tailwind CSS", "Mantine", "AG Grid"],
  },
  {
    key: "backend",
    skills: ["Node.js", "NestJS", "Express.js", "FastAPI", "REST APIs", "Socket.IO"],
  },
  {
    key: "data",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Prisma", "TypeORM", "SQLAlchemy", "Repository Pattern", "Modular Architecture", "SOLID"],
  },
  {
    key: "devops",
    skills: ["Docker", "Docker Compose", "Linux", "Nginx", "IIS", "GitHub Actions", "Git", "GitHub", "Playwright", "Postman", "Swagger / OpenAPI"],
  },
  {
    key: "ai",
    skills: ["LLM APIs", "RAG", "Embeddings", "Vector Search", "AI Integration", "AI-assisted Development"],
  },
] as const;
=======
import { getLocalizedProject } from "@/i18n/projectTranslations";
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f

export default function Resume() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage ?? i18n.language;

  const selectedProjects = projects
    .filter((project) =>
      ["neco", "pomodoro", "ketabdaneh", "ai-chat", "reqsender"].includes(project.slug),
    )
    .map((project) => getLocalizedProject(project, language));

  return (
    <div className="relative min-h-screen overflow-hidden">
<<<<<<< HEAD
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-brand/10 blur-[150px]"
      />
=======
      <AmbientAura tone="brand" />
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f

      <main className="relative mx-auto max-w-5xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
<<<<<<< HEAD
=======
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
          className="border-b border-border pb-10"
        >
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
<<<<<<< HEAD
              <p className="eyebrow">{t("resume.eyebrow")}</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Mahdi Mousavi
              </h1>
              <p className="mt-3 text-lg text-foreground/80 sm:text-xl">
=======
              <p className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                {t("resume.eyebrow")}
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {profile.name}
              </h1>
              <p className="mt-3 text-lg text-foreground/85 sm:text-xl">
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
                {t("resume.title")}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
                {t("resume.summary")}
              </p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span>{t("resume.location")}</span>
<<<<<<< HEAD
                <a className="transition-colors hover:text-brand" href="mailto:MahdiMousavi40@gmail.com" dir="auto">
                  MahdiMousavi40@gmail.com
                </a>
                <a
                  className="transition-colors hover:text-brand"
                  href="https://github.com/arayina"
                  target="_blank"
                  rel="noreferrer"
                  dir="auto"
                >
                  github.com/arayina
=======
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
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 md:justify-end">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({
<<<<<<< HEAD
                  className: "h-10 rounded-xl bg-foreground px-4 text-background hover:bg-foreground/90",
=======
                  className:
                    "h-10 rounded-xl bg-foreground px-4 text-background hover:bg-foreground/90",
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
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
<<<<<<< HEAD
                  className: "h-10 rounded-xl border-border bg-card px-4 text-foreground hover:bg-muted",
=======
                  className:
                    "h-10 rounded-xl border-border bg-card px-4 text-foreground hover:border-brand/40 hover:bg-muted",
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
                })}
              >
                <Download className="me-2 h-4 w-4" aria-hidden="true" />
                {t("resume.download")}
              </a>
              <a
<<<<<<< HEAD
                href={resumeDocxUrl}
                download
                className={buttonVariants({
                  variant: "outline",
                  className: "h-10 rounded-xl border-border bg-card px-4 text-foreground hover:bg-muted",
=======
                href={profile.resumeDocxUrl}
                download
                className={buttonVariants({
                  variant: "outline",
                  className:
                    "h-10 rounded-xl border-border bg-card px-4 text-foreground hover:border-brand/40 hover:bg-muted",
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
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
<<<<<<< HEAD
                <article key={experience.company} className="border-s border-border ps-5 sm:ps-6">
=======
                <article
                  key={experience.company}
                  className="border-s border-border ps-5 sm:ps-6"
                >
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-foreground">
                        {t(`experience.roles.${experience.roleKey}`)}
                      </h3>
                      <p className="text-sm text-brand">{experience.company}</p>
                    </div>
<<<<<<< HEAD
                    <span className="text-sm text-muted-foreground" dir="auto">
                      {t(`experience.periods.${experience.id}`, { defaultValue: experience.period })}
=======
                    <span
                      className="font-mono text-xs text-muted-foreground sm:text-sm"
                      dir="auto"
                    >
                      {t(`experience.periods.${experience.id}`, {
                        defaultValue: experience.period,
                      })}
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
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
<<<<<<< HEAD
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.key} className="rounded-2xl border border-border bg-card/70 p-5">
                  <h3 className="text-sm font-medium text-foreground">
                    {t(`resume.skillGroups.${group.key}`)}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-border bg-muted/60 px-2.5 py-1.5 text-xs text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
=======
            <div className="mt-7">
              <SkillsMatrix compact />
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
            </div>
          </section>

          <section>
            <SectionTitle>{t("resume.sections.projects")}</SectionTitle>
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {selectedProjects.map((project) => (
<<<<<<< HEAD
                <article key={project.slug} className="rounded-2xl border border-border bg-card/70 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-brand">{project.category}</p>
                      <h3 className="mt-2 text-lg font-medium text-foreground">{project.title}</h3>
                    </div>
                    <FileText className="h-4 w-4 shrink-0 text-muted-foreground/60" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 6).map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"
=======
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
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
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
<<<<<<< HEAD
                    {project.github && (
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
                </article>
=======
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
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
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
<<<<<<< HEAD
      <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{children}</h2>
=======
      <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {children}
      </h2>
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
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
<<<<<<< HEAD
    <div className="rounded-2xl border border-border bg-card/70 p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-brand">{degree}</p>
      <h3 className="mt-2 text-lg font-medium text-foreground">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{institution}</p>
    </div>
=======
    <SpotlightCard className="rounded-2xl p-5 sm:p-6">
      <p className="font-mono text-xs font-medium uppercase tracking-wider text-brand">
        {degree}
      </p>
      <h3 className="mt-2 text-lg font-medium text-foreground">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{institution}</p>
    </SpotlightCard>
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
  );
}
