import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";

import type { Project } from "@/data/projects";

interface ProjectOverviewProps {
    project: Project;
}

export default function ProjectOverview({
    project,
}: ProjectOverviewProps) {
    const { t } = useTranslation();
    return (
        <div className="grid gap-6 lg:grid-cols-2">
            <Card className="rounded-3xl border-border bg-card">
                <CardContent className="p-6">
                    <h2 className="text-xl font-semibold text-foreground">
                        {t("projectDetails.overview.title")}
                    </h2>

                    <p className="mt-4 leading-7 text-muted-foreground">
                        {project.description}
                    </p>
                </CardContent>
            </Card>

            <Card className="rounded-3xl border-border bg-card">
                <CardContent className="p-6">
                    <h2 className="text-xl font-semibold text-foreground">
                        {t("projectDetails.overview.status")}
                    </h2>

                    <div className="mt-4">
                        <Badge variant="secondary">
                            {project.status}
                        </Badge>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}