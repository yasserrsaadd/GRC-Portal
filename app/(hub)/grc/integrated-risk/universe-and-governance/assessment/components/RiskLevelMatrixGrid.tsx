"use client";
import { Separator } from "@/components/ui/separator";
import { memo } from "react";


// Compute appetite class by score
function appetiteClass(score: number): string {
if (score <= 6) return "bg-success/10 border-success/30 text-success"; // Within
if (score <= 12) return "bg-warning/10 border-warning/30 text-warning"; // Review
return "bg-danger/10 border-danger/30 text-danger"; // Outside
}


const impacts = [
{ key: 1, label: "Insignificant (1)" },
{ key: 2, label: "Minor (2)" },
{ key: 3, label: "Moderate (3)" },
{ key: 4, label: "Major (4)" },
{ key: 5, label: "Catastrophic (5)" },
] as const;


const likelihoods = [
{ key: 5, label: "Almost Certain (5)" },
{ key: 4, label: "Likely (4)" },
{ key: 3, label: "Possible (3)" },
{ key: 2, label: "Unlikely (2)" },
{ key: 1, label: "Rare (1)" },
] as const;


function levelName(score: number): string {
if (score <= 6) return "Medium"; // per screenshot, many are Medium
if (score <= 12) return "High";
return "Extreme";
}


function appetiteText(score: number): string {
if (score <= 6) return "Within Appetite";
if (score <= 12) return "Review Required";
return "Outside Appetite";
}


const Cell = memo(function Cell({ s }: { s: number }) {
const cls = appetiteClass(s);
return (
<div className={`border ${cls} rounded-lg p-2.5 h-full`}>
<div className="text-[12px] leading-4 font-semibold">{levelName(s)}</div>
<div className="text-[11px] leading-4 opacity-80">({s})</div>
<div className="text-[11px] leading-4 mt-1">{appetiteText(s)}</div>
</div>
);
});

const RiskLevelMatrixGrid = memo(function RiskLevelMatrixGrid() {
return (
<div className="overflow-hidden">
<div className="flex items-center justify-between px-4 sm:px-6 py-3">
<h3 className="text-[15px] font-semibold text-foreground">Risk Level Matrix</h3>
<div className="text-[10.5px] text-muted-foreground">Risk Level = Impact value × Likelihood value</div>
</div>
<Separator />


{/* Grid with header row/col */}
<div className="p-4 sm:p-6">
<div className="rounded-xl border bg-card">
{/* Column headers */}
<div className="grid" style={{gridTemplateColumns: "180px repeat(5, minmax(140px,1fr))"}}>
<div className="rounded-tl-xl p-3 text-xs text-muted-foreground">Likelihood | Impact</div>
{impacts.map((c, i) => (
<div key={c.key} className={`p-3 text-xs text-muted-foreground ${i===impacts.length-1?"rounded-tr-xl":""}`}>{c.label}</div>
))}
</div>


{/* Rows */}
{likelihoods.map((row, rIdx) => (
<div key={row.key} className="grid border-t" style={{gridTemplateColumns: "180px repeat(5, minmax(140px,1fr))"}}>
<div className={`p-3 text-sm font-medium ${rIdx===likelihoods.length-1?"rounded-bl-xl":""}`}>{row.label}</div>
{impacts.map((col, cIdx) => {
const score = row.key * col.key;
const isLast = rIdx===likelihoods.length-1 && cIdx===impacts.length-1;
return (
<div key={col.key} className={`p-2 border-l ${isLast?"rounded-br-xl":""}`}>
<Cell s={score} />
</div>
);
})}
</div>
))}
</div>
</div>
</div>
);
});


export default RiskLevelMatrixGrid;