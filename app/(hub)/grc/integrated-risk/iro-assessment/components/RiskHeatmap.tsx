"use client";

import { memo } from "react";
import type { HeatCell } from "../types";

interface Props {
    heatmap: HeatCell[];
    selectedCellId?: string;
    onCellClick: (id?: string) => void;
}

const severityClasses: Record<
    HeatCell["severity"],
    { bg: string; border: string; text: string }
> = {
    low: {
        bg: "bg-emerald-50",
        border: "border-emerald-100",
        text: "text-emerald-700",
    },
    medium: {
        bg: "bg-amber-50",
        border: "border-amber-100",
        text: "text-amber-700",
    },
    high: {
        bg: "bg-sky-50",
        border: "border-sky-100",
        text: "text-sky-700",
    },
    extreme: {
        bg: "bg-rose-50",
        border: "border-rose-100",
        text: "text-rose-700",
    },
};

const RiskHeatmap = memo(function RiskHeatmap({
    heatmap,
    selectedCellId,
    onCellClick,
}: Props) {
    const sorted = [...heatmap].sort((a, b) => {
        if (a.impact === b.impact) return a.likelihood - b.likelihood;
        return b.impact - a.impact; // impact desc (5 أعلى)
    });

    const handleCellClick = (id: string) => {
        onCellClick(selectedCellId === id ? undefined : id);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold text-foreground">Risk Heat Map</p>
                    <p className="text-xs text-muted-foreground">
                        Click on cells to filter risks by score range.
                    </p>
                </div>
                <p className="text-[11px] text-muted-foreground">
                    Likelihood (1–5) × Impact (1–5)
                </p>
            </div>

            <div className="relative">
                <div className="grid grid-cols-5 gap-3">
                    {sorted.map((cell) => {
                        const variant = severityClasses[cell.severity];
                        const isActive = selectedCellId === cell.id;

                        return (
                            <button
                                key={cell.id}
                                type="button"
                                onClick={() => handleCellClick(cell.id)}
                                className={[
                                    "flex flex-col items-center justify-center rounded-xl border text-xs font-medium shadow-sm transition",
                                    variant.bg,
                                    variant.border,
                                    "min-h-[80px] sm:min-h-[96px]",
                                    isActive ? "ring-2 ring-offset-2 ring-sky-400" : "hover:shadow-md",
                                ].join(" ")}
                            >
                                <span className="text-[11px] text-muted-foreground">Score</span>
                                <span className={`text-xl font-semibold ${variant.text}`}>{cell.count}</span>
                                <span className="mt-1 text-[11px] text-muted-foreground">
                                    {cell.label}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>← Lower Impact</span>
                    <span>Higher Likelihood →</span>
                </div>
                <div className="mt-1 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>Likelihood Decreases</span>
                    <span>Impact Increases →</span>
                </div>
            </div>
        </div>
    );
});

export default RiskHeatmap;
