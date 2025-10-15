"use client";
import { cn } from "@/lib/utils";
import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import { ResultsTable } from "./ResultsTable";
import { SummaryBanner } from "./SummaryBanner";
import { EmissionsEstimatorProps, SupplierEstimate } from "./types";
import { useAiEstimates } from "./use-ai-estimates";
import { totalAi } from "./utils";


const STATIC_SAMPLE: ReadonlyArray<SupplierEstimate> = [
{ id: "1", supplier: "User", region: "EG", sector: "test", aiEstimate: 27500, confidence: 75 },
{ id: "2", supplier: "User", region: "Benin", sector: "test", aiEstimate: 27500, confidence: 45 },
{ id: "3", supplier: "test", region: "Benin", sector: "test", aiEstimate: 27500, confidence: 90 },
] as const;


export default function EmissionsEstimator({ fetchUrl, initialData = STATIC_SAMPLE, className }: EmissionsEstimatorProps) {
const { rows, loading, error } = useAiEstimates(fetchUrl, initialData);
const total = React.useMemo(() => totalAi(rows), [rows]);


return (
<section className={cn("space-y-3", className)} aria-label="AI Emissions Estimator">
<SummaryBanner total={total} />


{error ? (
<Card className="border-destructive/40">
<CardContent className="p-4 text-sm text-destructive">{error}</CardContent>
</Card>
) : null}


{loading ? (
<Card>
<CardContent className="p-4 text-sm text-muted-foreground">Loading estimates…</CardContent>
</Card>
) : (
<ResultsTable rows={rows} />
)}
</section>
);
}