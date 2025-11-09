"use client";
import { memo } from "react";
import type { RowCriterion } from "../types/matrix.types";
import { Bar } from "./Bars";
import MatrixTable from "./MatrixTable";
import MatrixToolbar from "./MatrixToolbar";
import SectionHeader from "./SectionHeader";
import VersionStrip from "./VersionStrip";


const likelihoodRows: RowCriterion[] = [
{
name: "Likelihood",
byLevel: [
{ level: 1, title: "Rare", lines: ["<10% chance", "May occur only in exceptional", "circumstances"] },
{ level: 2, title: "Unlikely", lines: ["<30% chance", "Could occur at some time"] },
{ level: 3, title: "Possible", lines: [">50% chance", "Might occur at some time"] },
{ level: 4, title: "Likely", lines: [">80% chance", "Will probably occur in most", "circumstances"] },
{ level: 5, title: "Almost Certain", lines: [">90% chance", "Expected to occur in most", "circumstances"] },
],
},
];


const impactRows: RowCriterion[] = [
{
name: "Impact",
byLevel: [
{ level: 1, title: "Insignificant", lines: ["Financial: <10K$", "No damage", "No implications"] },
{ level: 2, title: "Minor", lines: ["Financial: $10K–$100K", "Local media", "Minor breaches"] },
{ level: 3, title: "Moderate", lines: ["Financial: $100K–$1M", "National media", "Potential fines"] },
{ level: 4, title: "Major", lines: ["Financial: $1M–$10M", "International media", "Substantial fines"] },
{ level: 5, title: "Catastrophic", lines: ["Financial: >$10M", "Long‑term damage", "Legal action/license loss"] },
],
},
];


const RiskMatrixSection = memo(function RiskMatrixSection() {
return (
<div className="overflow-hidden">
<SectionHeader title="Risk Matrix Configuration" actions={<MatrixToolbar />} />
<Bar>
<div className="flex items-center gap-4 text-xs sm:text-[13px]">
<span className="font-medium">Matrix Type:</span>
<div className="flex items-center gap-3">
<label className="inline-flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full border bg-background"/>Inherent Risk</label>
<label className="inline-flex items-center gap-2 opacity-70"><span className="h-2.5 w-2.5 rounded-full border bg-background"/>Residual Risk</label>
</div>
</div>
</Bar>
<VersionStrip />
<div className="p-4 sm:p-6 space-y-6">
<div className="text-[13px] font-semibold text-foreground">Criteria of Likelihood</div>
<MatrixTable rows={likelihoodRows} />
<div className="text-[13px] font-semibold text-foreground">Criteria of Impact</div>
<MatrixTable rows={impactRows} />
</div>
</div>
);
});


export default RiskMatrixSection;