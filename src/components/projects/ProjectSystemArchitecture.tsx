import {
  Activity,
  Bell,
  Brain,
  Database,
  Globe,
  LockKeyhole,
  Server,
} from "lucide-react";
import { useTranslation } from "react-i18next";

import { SpotlightCard } from "@/components/shared/SpotlightCard";
import type { Project } from "@/data/projects";

interface ProjectSystemArchitectureProps {
  project: Project;
}

export default function ProjectSystemArchitecture({
  project,
}: ProjectSystemArchitectureProps) {
  const { t } = useTranslation();

  if (project.slug === "pomodoro") {
    return <PomodoroArchitecture t={t} />;
  }

  if (project.slug === "ketabdaneh") {
    return <KetabdanehArchitecture t={t} />;
  }

  if (project.slug === "reqsender") {
    return <ReqSenderArchitecture t={t} />;
  }

  return null;
}

type Translate = (key: string) => string;

function PomodoroArchitecture({ t }: { t: Translate }) {
  return (
    <ArchitectureSection
      eyebrow={t("projectDetails.systemArchitecture.eyebrow")}
      title="Next.js → NestJS → PostgreSQL"
      description={t("projectDetails.systemArchitecture.pomodoro.description")}
      nodes={[
        {
          icon: Globe,
          title: t("projectDetails.systemArchitecture.pomodoro.frontend"),
          items: ["React", "TypeScript", "React Hook Form", "Zod", "Zustand"],
        },
        {
          icon: Server,
          title: t("projectDetails.systemArchitecture.pomodoro.backend"),
          items: ["REST API", "Authentication", "OAuth", "2FA", "Business Services"],
        },
        {
          icon: Database,
          title: t("projectDetails.systemArchitecture.pomodoro.database"),
          items: ["TypeORM", "User Data", "Tasks", "Focus Sessions", "Profiles"],
        },
      ]}
      features={[
        {
          icon: LockKeyhole,
          title: t("projectDetails.systemArchitecture.pomodoro.secureSessions.title"),
          description: t(
            "projectDetails.systemArchitecture.pomodoro.secureSessions.description",
          ),
        },
        {
          icon: Brain,
          title: t("projectDetails.systemArchitecture.pomodoro.persistentTimer.title"),
          description: t(
            "projectDetails.systemArchitecture.pomodoro.persistentTimer.description",
          ),
        },
        {
          icon: Server,
          title: t(
            "projectDetails.systemArchitecture.pomodoro.idempotentPersistence.title",
          ),
          description: t(
            "projectDetails.systemArchitecture.pomodoro.idempotentPersistence.description",
          ),
        },
      ]}
    />
  );
}

function KetabdanehArchitecture({ t }: { t: Translate }) {
  return (
    <ArchitectureSection
      eyebrow={t("projectDetails.systemArchitecture.eyebrow")}
      title="Next.js → FastAPI → PostgreSQL"
      description={t("projectDetails.systemArchitecture.ketabdaneh.description")}
      nodes={[
        {
          icon: Globe,
          title: t("projectDetails.systemArchitecture.ketabdaneh.frontend"),
          items: ["React", "TypeScript", "next-intl", "Typed API Client", "RTL / LTR"],
        },
        {
          icon: Server,
          title: t("projectDetails.systemArchitecture.ketabdaneh.backend"),
          items: ["REST API", "Modular Monolith", "JWT Auth", "RBAC", "Domain Services"],
        },
        {
          icon: Database,
          title: t("projectDetails.systemArchitecture.ketabdaneh.database"),
          items: ["SQLAlchemy", "Alembic", "People", "Events", "Assignments"],
        },
      ]}
      features={[
        {
          icon: Bell,
          title: t(
            "projectDetails.systemArchitecture.ketabdaneh.backgroundDelivery.title",
          ),
          description: t(
            "projectDetails.systemArchitecture.ketabdaneh.backgroundDelivery.description",
          ),
        },
        {
          icon: LockKeyhole,
          title: t("projectDetails.systemArchitecture.ketabdaneh.hardenedEdge.title"),
          description: t(
            "projectDetails.systemArchitecture.ketabdaneh.hardenedEdge.description",
          ),
        },
        {
          icon: Activity,
          title: t(
            "projectDetails.systemArchitecture.ketabdaneh.operationalReadiness.title",
          ),
          description: t(
            "projectDetails.systemArchitecture.ketabdaneh.operationalReadiness.description",
          ),
        },
      ]}
    />
  );
}

function ReqSenderArchitecture({ t }: { t: Translate }) {
  return (
    <ArchitectureSection
      eyebrow={t("projectDetails.systemArchitecture.eyebrow")}
      title="Next.js → FastAPI → PostgreSQL"
      description={t("projectDetails.systemArchitecture.reqsender.description")}
      nodes={[
        {
          icon: Globe,
          title: t("projectDetails.systemArchitecture.reqsender.frontend"),
          items: ["React", "TypeScript", "Typed API Client", "SSE Stream Consumer", "Analytics UI"],
        },
        {
          icon: Server,
          title: t("projectDetails.systemArchitecture.reqsender.backend"),
          items: ["REST + SSE API", "HTTPX Async", "Playwright Pool", "Proxy Rotation", "Services"],
        },
        {
          icon: Database,
          title: t("projectDetails.systemArchitecture.reqsender.database"),
          items: ["SQLAlchemy", "Alembic", "Target URLs", "Proxies", "Executions"],
        },
      ]}
      features={[
        {
          icon: Activity,
          title: t("projectDetails.systemArchitecture.reqsender.sseStreaming.title"),
          description: t(
            "projectDetails.systemArchitecture.reqsender.sseStreaming.description",
          ),
        },
        {
          icon: Brain,
          title: t("projectDetails.systemArchitecture.reqsender.browserPool.title"),
          description: t(
            "projectDetails.systemArchitecture.reqsender.browserPool.description",
          ),
        },
        {
          icon: LockKeyhole,
          title: t("projectDetails.systemArchitecture.reqsender.proxyRotation.title"),
          description: t(
            "projectDetails.systemArchitecture.reqsender.proxyRotation.description",
          ),
        },
      ]}
    />
  );
}

function ArchitectureSection({
<<<<<<< HEAD
    eyebrow,
    title,
    description,
    nodes,
    features,
}: {
    eyebrow: string;
    title: string;
    description: string;
    nodes: {
        icon: typeof Globe;
        title: string;
        items: string[];
    }[];
    features: {
        icon: typeof Globe;
        title: string;
        description: string;
    }[];
}) {
    return (
        <section>
            <div className="mb-6">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">
                    {eyebrow}
                </p>

                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                    {title}
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
                    {description}
                </p>
            </div>

            <Card className="mx-auto max-w-5xl rounded-3xl border-border bg-card">
                <CardContent className="p-6 sm:p-8">
                    <div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">
                        {nodes.map((node, index) => (
                            <div key={node.title} className="contents">
                                {index > 0 && <FlowArrow />}
                                <ArchitectureNode {...node} />
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-3">
                        {features.map((feature) => (
                            <ArchitectureFeature key={feature.title} {...feature} />
                        ))}
                    </div>
                </CardContent>
            </Card>
        </section>
    );
}

function ArchitectureNode({
    icon: Icon,
    title,
    items,
=======
  eyebrow,
  title,
  description,
  nodes,
  features,
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
}: {
  eyebrow: string;
  title: string;
  description: string;
  nodes: {
    icon: typeof Globe;
    title: string;
    items: string[];
<<<<<<< HEAD
}) {
    return (
        <div className="rounded-2xl border border-border bg-muted/50 p-5">
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                </div>

                <h3 className="text-sm font-semibold text-foreground">{title}</h3>
            </div>

            <div className="mt-5 space-y-2">
                {items.map((item) => (
                    <div
                        key={item}
                        className="rounded-xl border border-border/70 bg-background px-3 py-2 text-xs text-muted-foreground"
                    >
                        {item}
                    </div>
                ))}
            </div>
        </div>
    );
}

function FlowArrow() {
    return (
        <div className="hidden justify-center text-muted-foreground/50 lg:flex">
            <span className="text-2xl">→</span>
        </div>
    );
}

function ArchitectureFeature({
    icon: Icon,
    title,
    description,
}: {
=======
  }[];
  features: {
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
    icon: typeof Globe;
    title: string;
    description: string;
  }[];
}) {
<<<<<<< HEAD
    return (
        <div className="rounded-2xl border border-border/70 bg-muted/50 p-4">
            <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-emerald-600 dark:text-emerald-600 dark:text-emerald-400" />
                <h4 className="text-sm font-medium text-foreground">{title}</h4>
            </div>

            <p className="mt-2 text-xs leading-5 text-muted-foreground/70">{description}</p>
=======
  return (
    <section>
      <div className="mb-6">
        <p className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
          {eyebrow}
        </p>

        <h2 className="mt-2 font-mono text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          {title}
        </h2>

        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
          {description}
        </p>
      </div>

      <SpotlightCard className="mx-auto max-w-5xl p-6 sm:p-8">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">
          {nodes.map((node, index) => (
            <div key={node.title} className="contents">
              {index > 0 && <FlowArrow />}
              <ArchitectureNode {...node} />
            </div>
          ))}
>>>>>>> 4a8bac7eb603f0d02a445bc38c90866eb936b33f
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {features.map((feature) => (
            <ArchitectureFeature key={feature.title} {...feature} />
          ))}
        </div>
      </SpotlightCard>
    </section>
  );
}

function ArchitectureNode({
  icon: Icon,
  title,
  items,
}: {
  icon: typeof Globe;
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-border bg-muted/50 p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>

        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      </div>

      <div className="mt-5 space-y-2">
        {items.map((item) => (
          <div
            key={item}
            className="rounded-xl border border-border/75 bg-background/85 px-3 py-2 font-mono text-xs text-muted-foreground"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function FlowArrow() {
  return (
    <div
      className="hidden justify-center font-mono text-muted-foreground/50 lg:flex"
      aria-hidden="true"
    >
      <span className="text-2xl rtl:rotate-180">→</span>
    </div>
  );
}

function ArchitectureFeature({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Globe;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-border/75 bg-muted/50 p-4">
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        <h4 className="text-sm font-medium text-foreground">{title}</h4>
      </div>

      <p className="mt-2 text-xs leading-5 text-muted-foreground/80">
        {description}
      </p>
    </div>
  );
}
