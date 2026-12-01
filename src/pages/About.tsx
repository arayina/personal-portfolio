import { ArrowRight, BrainCircuit, Code2, Layers3, Rocket, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import {
  AmbientAura,
  PageHeader,
  Reveal,
} from "@/components/shared/MotionPrimitives";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { buttonVariants } from "@/components/ui/button";

const focusAreas = [
  { key: "frontend", icon: Code2 },
  { key: "fullStack", icon: Layers3 },
  { key: "ai", icon: BrainCircuit },
  { key: "production", icon: Rocket },
] as const;

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AmbientAura tone="brand" />

      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <PageHeader
          eyebrow={t("about.eyebrow")}
          title={t("about.heroTitle")}
          description={t("about.heroDescription")}
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <SpotlightCard className="h-full p-7 sm:p-9">
              <h2 className="text-xl font-semibold text-foreground">
                {t("about.howIWork.title")}
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-7 text-muted-foreground">
                <p>{t("about.howIWork.paragraph1")}</p>
                <p>{t("about.howIWork.paragraph2")}</p>
                <p>{t("about.howIWork.paragraph3")}</p>
              </div>

              <Link
                to="/experience"
                className={buttonVariants({
                  className:
                    "mt-7 h-10 rounded-xl bg-foreground px-4 text-background hover:bg-foreground/90",
                })}
              >
                {t("about.howIWork.cta")}
                <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.08}>
            <SpotlightCard className="flex h-full flex-col justify-between bg-muted/40 p-7 sm:p-9">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-brand/20 bg-brand/10 text-brand">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>

                <h2 className="mt-5 text-xl font-semibold text-foreground">
                  {t("about.team.title")}
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {t("about.team.description")}
                </p>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        <section className="mt-5 grid gap-4 sm:grid-cols-2">
          {focusAreas.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.key} delay={index * 0.05} className="h-full">
                <SpotlightCard className="group h-full p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted text-brand transition-colors group-hover:border-brand/30 group-hover:bg-brand/10">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {t(`about.focusAreas.${item.key}.title`)}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {t(`about.focusAreas.${item.key}.description`)}
                  </p>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </section>
      </div>
    </div>
  );
}
