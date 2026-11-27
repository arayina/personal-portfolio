import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "react-i18next";

import type { Project } from "@/data/projects";

interface ProjectChallengesProps {
    project: Project;
}

export default function ProjectChallenges({
    project,
}: ProjectChallengesProps) {
    const { t } = useTranslation();
    return (
        <Card className="rounded-3xl border-border bg-card">
            <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-foreground">
                    {t("projectDetails.challenges")}
                </h2>

                {project.challenges.length > 0 ? (
                    <div className="mt-5 space-y-4">
                        {project.challenges.map(
                            (challenge) => (
                                <div
                                    key={challenge}
                                    className="rounded-2xl border border-border/70 bg-muted/50 px-5 py-4 text-sm leading-6 text-muted-foreground"
                                >
                                    {challenge}
                                </div>
                            ),
                        )}
                    </div>
                ) : (
                    <p className="mt-5 text-sm text-muted-foreground/70">
                        {t("projectDetails.challengesSoon")}
                    </p>
                )}
            </CardContent>
        </Card>
    );
}