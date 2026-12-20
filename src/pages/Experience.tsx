import { BriefcaseBusiness, CalendarDays } from "lucide-react";
import { useTranslation } from "react-i18next";

import {
  AmbientAura,
  PageHeader,
  Reveal,
} from "@/components/shared/MotionPrimitives";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { experiences } from "@/data/experience";
import { cn } from "@/lib/utils";

export default function Experience() {
  const { t } = useTranslation();

<<<<<<< HEAD
    return (
        <div className="relative min-h-screen overflow-hidden">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-[450px] w-[650px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[140px]"
            />

            <div className="relative mx-auto max-w-5xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                    <p className="eyebrow">{t("experience.eyebrow")}</p>

                    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                        {t("experience.title")}
                    </h1>

                    <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                        {t("experience.description")}
                    </p>
                </motion.div>

                <div className="relative mt-12">
                    <div
                        aria-hidden="true"
                        className="absolute start-[7px] top-2 hidden h-[calc(100%-2rem)] w-px bg-border sm:block"
                    />

                    <div className="space-y-5">
                        {experiences.map((experience, index) => (
                            <motion.article
                                key={experience.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ delay: index * 0.04 }}
                                className="relative sm:ps-10"
                            >
                                <div
                                    aria-hidden="true"
                                    className="absolute start-0 top-7 hidden h-3.5 w-3.5 rounded-full border-2 border-brand bg-background sm:block"
                                />

                                <div className="rounded-3xl border border-border bg-card/80 p-6 backdrop-blur transition-colors hover:border-brand/25 sm:p-7">
                                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                                        <div>
                                            <h2 className="text-lg font-semibold text-foreground sm:text-xl">
                                                {t(`experience.roles.${experience.roleKey}`)}
                                            </h2>

                                            <div className="mt-2 flex items-center gap-2 text-sm text-brand">
                                                <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
                                                {experience.company}
                                            </div>
                                        </div>

                                        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs text-muted-foreground">
                                            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                                            <span dir="auto">{t(`experience.periods.${experience.id}`, { defaultValue: experience.period })}</span>
                                        </div>
                                    </div>

                                    <ul className="mt-5 space-y-2.5">
                                        {experience.highlightKeys.map((key) => (
                                            <li
                                                key={key}
                                                className="flex gap-3 text-sm leading-6 text-muted-foreground"
                                            >
                                                <span
                                                    aria-hidden="true"
                                                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60"
                                                />
                                                <span>{t(`experience.highlights.${key}`)}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.article>
                        ))}
=======
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientAura tone="violet" />

      <div className="relative mx-auto max-w-5xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <PageHeader
          eyebrow={t("experience.eyebrow")}
          title={t("experience.title")}
          description={t("experience.description")}
        />

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute start-[7px] top-2 hidden h-[calc(100%-2rem)] w-px bg-linear-to-b from-brand/60 via-border to-transparent sm:block"
          />

          <div className="space-y-5">
            {experiences.map((experience, index) => {
              const isCurrent = index === 0;

              return (
                <Reveal
                  key={experience.id}
                  delay={index * 0.04}
                  className="relative sm:ps-10"
                >
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute start-0 top-7 hidden h-3.5 w-3.5 rounded-full border-2 bg-background sm:block",
                      isCurrent
                        ? "border-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.7)]"
                        : "border-brand",
                    )}
                  />

                  <SpotlightCard className="p-6 sm:p-7">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h2 className="text-lg font-semibold text-foreground sm:text-xl">
                          {t(`experience.roles.${experience.roleKey}`)}
                        </h2>

                        <div className="mt-2 flex items-center gap-2 text-sm font-medium text-brand">
                          <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
                          {experience.company}
                        </div>
                      </div>

                      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 font-mono text-xs text-muted-foreground">
                        {isCurrent && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                        )}
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                        <span dir="auto">
                          {t(`experience.periods.${experience.id}`, {
                            defaultValue: experience.period,
                          })}
                        </span>
                      </div>
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
                    </div>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {experience.highlightKeys.map((key) => (
                        <li
                          key={key}
                          className="flex gap-3 rounded-2xl border border-border/65 bg-muted/40 px-4 py-3 text-sm leading-6 text-muted-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/70"
                          />
                          <span>{t(`experience.highlights.${key}`)}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
