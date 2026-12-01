import {
  Braces,
  CheckCircle2,
  Database,
  FileCode2,
  Layers3,
  Send,
} from "lucide-react";
import { useTranslation } from "react-i18next";

import { SpotlightCard } from "@/components/shared/SpotlightCard";
import type { Project } from "@/data/projects";

interface ProjectFormArchitectureProps {
  project: Project;
}

const icons = [
  FileCode2,
  Braces,
  Database,
  Layers3,
  CheckCircle2,
  Send,
];

const ruleKeys = ["required", "readonly", "validation", "rendering"] as const;

export default function ProjectFormArchitecture({
  project,
}: ProjectFormArchitectureProps) {
  const { t } = useTranslation();
  const architecture = project.caseStudy?.formArchitecture;

  if (!architecture) {
    return null;
  }

  return (
    <section>
      <div className="mb-6">
        <p className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
          {t("projectDetails.formArchitecture.eyebrow")}
        </p>

        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
          {t("projectDetails.formArchitecture.title")}
        </h2>

        <p className="mt-3 max-w-4xl text-sm leading-7 text-muted-foreground">
          {architecture.summary}
        </p>
      </div>

      <div className="space-y-6">
        <SpotlightCard className="mx-auto w-full max-w-4xl p-6 sm:p-8">
          <div className="mb-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground/75">
              {t("projectDetails.formArchitecture.lifecycle")}
            </p>
          </div>

          <div className="space-y-3">
            {architecture.layers.map((layer, index) => {
              const Icon = icons[index] ?? Layers3;

              return (
                <div key={layer.title}>
                  <div className="flex gap-4 rounded-2xl border border-border/75 bg-muted/50 p-5 transition-colors hover:border-brand/25">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>

                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-muted-foreground/60">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <h3 className="text-sm font-semibold text-foreground">
                          {layer.title}
                        </h3>
                      </div>

                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {layer.description}
                      </p>
                    </div>
                  </div>

                  {index < architecture.layers.length - 1 && (
                    <div className="ms-5 h-3 border-s border-dashed border-border" />
                  )}
                </div>
              );
            })}
          </div>
        </SpotlightCard>

        <SpotlightCard className="mx-auto w-full max-w-4xl p-6 sm:p-7">
          <div className="text-center">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground/75">
              {t("projectDetails.formArchitecture.capabilities")}
            </p>
          </div>

          <div className="mx-auto mt-5 grid max-w-3xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {architecture.capabilities.map((capability) => (
              <div
                key={capability}
                className="flex min-h-20 items-center justify-center rounded-2xl border border-border/75 bg-muted/50 px-4 py-4 text-center transition-colors hover:border-brand/25"
              >
                <div className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-5 text-muted-foreground">
                    {capability}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {ruleKeys.map((rule) => (
          <SpotlightCard key={rule} className="rounded-2xl p-5">
            <p className="text-sm font-semibold text-foreground">
              {t(`projectDetails.formArchitecture.rules.${rule}.title`)}
            </p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground/80">
              {t(`projectDetails.formArchitecture.rules.${rule}.description`)}
            </p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
