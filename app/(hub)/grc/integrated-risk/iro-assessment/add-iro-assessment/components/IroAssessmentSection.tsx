
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { memo, useCallback, useState } from "react";

import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import IroHeader from "./IroHeader";
import RiskMatrixCard from "./RiskMatrixCard";
import RiskSummaryGrid from "./RiskSummaryGrid";

const IroAssessmentSectionBase = () => {
    const [showMatrix, setShowMatrix] = useState<boolean>(true);

    const toggleMatrix = useCallback(() => {
        setShowMatrix((prev) => !prev);
    }, []);

    return (
        <section className="w-full">
            <IroHeader />

            <Card className="border border-border/60 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between gap-4 border-b bg-muted/60 py-3.5">
                    <CardTitle className="text-sm font-semibold text-foreground">
                        Live Risk Calculation
                    </CardTitle>

                    <button
                        type="button"
                        onClick={toggleMatrix}
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
                    >
                        {showMatrix ? "Hide Matrix" : "Show Matrix"}
                        {showMatrix ? (
                            <FiChevronUp className="h-4 w-4" />
                        ) : (
                            <FiChevronDown className="h-4 w-4" />
                        )}
                    </button>
                </CardHeader>

                <CardContent className="space-y-4 p-4 sm:p-5">
                    <RiskSummaryGrid />
                    {showMatrix && <RiskMatrixCard />}
                </CardContent>
            </Card>
        </section>
    );
};

const IroAssessmentSection = memo(IroAssessmentSectionBase);
export default IroAssessmentSection;
