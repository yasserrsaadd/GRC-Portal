"use client";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { memo, useMemo } from "react";
import SectionHeader from "./SectionHeader";


export type Level = 1 | 2 | 3 | 4 | 5;
export interface CriterionLevel { level: Level; title: string; lines: string[]; }
export interface RowCriterion { name: string; byLevel: CriterionLevel[]; }


const MatrixTable = memo(function MatrixTable({ title, rows }: { title?: string; rows: RowCriterion[] }) {
const header = useMemo(() => ["Criteria", "Level 1", "Level 2", "Level 3", "Level 4", "Level 5"], []);
return (
<Card className="overflow-hidden">
{title !== undefined && <SectionHeader title={title || ""} />}
<Separator />
<div className="overflow-x-auto">
<table className="w-full min-w-[860px] text-[12.5px]">
<thead>
<tr className="bg-muted/50 text-muted-foreground">
{header.map((h) => (
<th key={h} className="text-left font-medium px-4 sm:px-6 py-2 whitespace-nowrap">{h}</th>
))}
</tr>
</thead>
<tbody>
{rows.map((r) => (
<tr key={r.name} className="border-t">
<td className="align-top px-4 sm:px-6 py-4 font-medium">{r.name}</td>
{r.byLevel.map((l) => (
<td key={l.level} className="align-top px-4 sm:px-6 py-4">
<div className="space-y-1">
<div className="text-foreground font-semibold text-[12.5px]">{l.title}</div>
{l.lines.map((ln, i) => (
<div key={i} className="text-muted-foreground leading-4">{ln}</div>
))}
</div>
</td>
))}
</tr>
))}
</tbody>
</table>
</div>
</Card>
);
});


export default MatrixTable;