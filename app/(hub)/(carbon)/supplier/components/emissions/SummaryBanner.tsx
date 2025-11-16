"use client";

import * as React from "react";
import { CiCalculator1 } from "react-icons/ci";
import { formatNumber } from "@/app/(hub)/Insights-reporting/materiality-assessment/_components/StaticData";
import { Card, CardContent } from "@/components/ui/card";


export const SummaryBanner = React.memo(function SummaryBanner({ total }: { total: number }) {
return (
<Card className="shadow-none border border-sky-200 bg-sky-50/80">
<CardContent className="p-4 sm:p-5">
<div className="flex items-start justify-between gap-4">
<div className="space-y-1">
<div className="flex items-center gap-2 text-sky-900">
<span className="inline-flex h-5 w-5 items-center justify-center rounded-sm text-sky-700"><CiCalculator1 /></span>
<h2 className="font-semibold">AI Emissions Estimator</h2>
</div>
<p className="text-xs sm:text-sm text-sky-800/80">
Generate estimates for suppliers without actual data using industry factors and regional multipliers.
</p>
</div>
<div className="text-right">
<div className="text-xs text-sky-700">Total AI Estimated tCO₂e</div>
<div className="text-lg sm:text-xl font-semibold text-sky-900">{formatNumber(total)}</div>
</div>
</div>
</CardContent>
</Card>
);
});