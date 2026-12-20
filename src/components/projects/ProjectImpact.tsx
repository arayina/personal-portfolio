import { Blocks, Database, Layers3, RefreshCw } from "lucide-react";
import { useTranslation } from "react-i18next";

import { SpotlightCard } from "@/components/shared/SpotlightCard";

const impactKeys = [
  { key: "architecture", icon: Layers3 },
  { key: "scalability", icon: Database },
  { key: "maintainability", icon: Blocks },
  { key: "evolution", icon: RefreshCw },
] as const;

export default function ProjectImpact() {
<<<<<<< HEAD
    const { t } = useTranslation();
    return (
        <section>
            <div className="mb-6">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">
                    {t("projectDetails.impact.eyebrow")}
                </p>

                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                    {t("projectDetails.impact.title")}
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                    The project required more than feature development. The frontend
                    architecture had to remain reusable, maintainable, and capable of
                    evolving with the product.
=======
  const { t } = useTranslation();

  return (
    <section>
      <div className="mb-6">
        <p className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
          {t("projectDetails.impact.eyebrow")}
        </p>

        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
          {t("projectDetails.impact.title")}
        </h2>

        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
          {t("projectDetails.impact.description")}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {impactKeys.map(({ key, icon: Icon }) => (
          <SpotlightCard key={key} className="rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-semibold text-foreground">
                  {t(`projectDetails.impact.items.${key}.title`)}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {t(`projectDetails.impact.items.${key}.description`)}
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
                </p>
              </div>
            </div>
<<<<<<< HEAD

            <div className="grid gap-4 md:grid-cols-2">
                {impactItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <Card
                            key={item.title}
                            className="rounded-2xl border-border bg-muted/50 transition-colors hover:bg-muted/50"
                        >
                            <CardContent className="p-6">
                                <div className="flex items-start gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/50">
                                        <Icon className="h-5 w-5 text-brand" />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-foreground">
                                            {item.title}
                                        </h3>

                                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </section>
    );
}
=======
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
