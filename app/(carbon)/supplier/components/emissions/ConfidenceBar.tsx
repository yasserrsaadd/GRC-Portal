"use client";
import { Progress } from "@/components/ui/progress";
import * as React from "react";
import { safePercent } from "./utils";


export const ConfidenceBar = React.memo(function ConfidenceBar({ value }: { value: number }) {
    const v = safePercent(value);
    return (
        <div className="flex items-center gap-3 min-w-[160px]">
            <Progress value={v} className="h-2 w-28" aria-label={`Confidence ${v}%`} />
            <span className="text-muted-foreground text-xs">{v}%</span>
        </div>
    );
});