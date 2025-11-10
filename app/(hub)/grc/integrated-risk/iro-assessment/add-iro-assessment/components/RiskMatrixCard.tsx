
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { memo, useMemo } from "react";
import { useShallow } from "zustand/react/shallow";
import {
    computeInherentScore,
    getRiskLevel,
    MAX_IMPACT,
    MAX_LIKELIHOOD,
} from "../risk-utils";
import { useIroAssessmentStore } from "../use-iro-assessment-store";

function getCellClasses(score: number): string {
    const level = getRiskLevel(score);
    if (level === "Low") return "bg-sky-50 text-sky-900 border-sky-100";
    if (level === "Medium")
        return "bg-amber-50 text-amber-900 border-amber-100";
    return "bg-rose-50 text-rose-900 border-rose-100";
}

const RiskMatrixCard = memo(function RiskMatrixCard() {
    const { likelihood, impact, setLikelihood, setImpact } =
        useIroAssessmentStore(
            useShallow((state) => ({
                likelihood: state.likelihood,
                impact: state.impact,
                setLikelihood: state.setLikelihood,
                setImpact: state.setImpact,
            }))
        );

    const inherentScore = useMemo(
        () => computeInherentScore(likelihood, impact),
        [likelihood, impact]
    );

    return (
        <Card className="mt-2 border border-border/60 bg-background/60">
            <CardHeader className="pb-2 pt-3">
                <CardTitle className="text-xs font-semibold text-muted-foreground">
                    5×5 Risk Matrix Reference
                </CardTitle>
            </CardHeader>

            <CardContent className="space-y-3 pb-4">
                {/* ===== Centered Matrix Wrapper ===== */}
                <div className="flex w-full justify-center">
                    <div className="inline-grid grid-cols-5 gap-2.5 rounded-2xl bg-muted/70 p-3 shadow-sm">
                        {Array.from({ length: MAX_LIKELIHOOD }, (_, rowIdx) => {
                            const row = MAX_LIKELIHOOD - rowIdx;
                            return Array.from({ length: MAX_IMPACT }, (_, colIdx) => {
                                const col = colIdx + 1;
                                const score = row * col;
                                const isSelected = row === likelihood && col === impact;

                                return (
                                    <button
                                        key={`${row}-${col}`}
                                        type="button"
                                        onClick={() => {
                                            setLikelihood(row);
                                            setImpact(col);
                                        }}
                                        className={cn(

                                            "flex h-12 w-16 items-center justify-center rounded-xl border text-sm font-semibold transition-all sm:h-14 sm:w-20",
                                            getCellClasses(score),
                                            "hover:shadow-md hover:ring-2 hover:ring-primary/60",
                                            isSelected &&
                                            "ring-2 ring-primary/80 shadow-md bg-background text-foreground"
                                        )}
                                    >
                                        {score}
                                    </button>
                                );
                            });
                        })}
                    </div>
                </div>


                <p className="text-center text-[11px] text-muted-foreground">
                    Current Selection: Likelihood {likelihood} × Impact {impact} ={" "}
                    <span className="font-semibold text-foreground">{inherentScore}</span>
                </p>
            </CardContent>
        </Card>
    );
});

export default RiskMatrixCard;
