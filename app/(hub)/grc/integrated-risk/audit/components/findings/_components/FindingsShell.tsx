"use client";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { memo, useMemo } from "react";
import type { EngagementItem } from "../lib/schemas/findings.schema";
import FindingsForm from "./FindingsForm";
import SidebarEngagements from "./SidebarEngagements";
import RecordsSection from "./sections/RecordsSection";

type Props = { engagements?: EngagementItem[] };

const FindingsShell = memo(function FindingsShell({ engagements }: Props) {
    const hasEngagements = !!(engagements && engagements.length > 0);

    const defaultEng = useMemo(() => {
        if (!hasEngagements) return "";
        return engagements![0]?.children?.[1]?.id ?? engagements![0]?.id ?? "";
    }, [hasEngagements, engagements]);

    return (
        <div className="w-full px-3 md:px-6 py-4">
            <div
                className={cn(

                    "grid gap-6",
                    hasEngagements ? "grid-cols-[260px_1fr]" : "grid-cols-1"
                )}
            >
                {/* Sidebar */}
                {hasEngagements && (
                    <aside
                        className={cn(

                            "shadow-xl bg-white rounded-xl p-3"
                        )}
                    >

                        <div className="hidden md:flex h-10 items-center px-3 font-medium">
                            Engagements
                        </div>

                        <SidebarEngagements items={engagements!} />
                    </aside>
                )}

                {/* Main */}
                <main className="min-w-0">
                    <div className="pl-6 mb-8 flex items-center justify-between">
                        <div>
                            <h1 className="text-xl font-semibold tracking-tight">Findings Register</h1>
                            <p className="text-sm text-muted-foreground">
                                Create a finding, then review linked findings &amp; working papers.
                            </p>
                        </div>

                    </div>
                    <Card className="p-4 md:p-6 pt-2 border-none bg-white shadow-xl">
                        <FindingsForm defaultEngagementId={defaultEng} />
                    </Card>
                    <RecordsSection />
                </main>
            </div>
        </div>
    );
});

export default FindingsShell;
