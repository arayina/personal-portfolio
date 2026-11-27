import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

import type { Project } from "@/data/projects";

interface ProjectArchitectureProps {
    project: Project;
}

export default function ProjectArchitecture({
    project,
}: ProjectArchitectureProps) {
    return (
        <ProjectArchitectureList
            items={project.architecture}
        />
    );
}

function ProjectArchitectureList({
    items,
}: {
    items: string[];
}) {
    const { t } = useTranslation();
    return (
        <Card className="rounded-3xl border-border bg-card">
            <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-foreground">
                    {t("projectDetails.tabs.architecture")}
                </h2>

                {items.length > 0 ? (
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {items.map((item) => (
                            <div
                                key={item}
                                className="rounded-2xl border border-border/70 bg-muted/50 px-5 py-4 text-sm text-muted-foreground"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="mt-5 text-sm text-muted-foreground/70">
                        {t("projectDetails.detailsSoon")}
                    </p>
                )}
            </CardContent>
        </Card>
    );
}