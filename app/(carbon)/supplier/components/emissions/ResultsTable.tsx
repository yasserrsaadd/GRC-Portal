"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import { formatNumber } from "@/app/(hub)/Insights-reporting/materiality-assessment/_components/StaticData";
import * as React from "react";
import { SupplierEstimate } from "../../lib/types";
import { ConfidenceBar } from "./ConfidenceBar";


export const ResultsTable = React.memo(function ResultsTable({ rows }: { rows: ReadonlyArray<SupplierEstimate> }) {
return (
<Card className="shadow-none">
<CardContent className="p-0">
<div className="p-4 text-sm text-muted-foreground">AI Estimation Results</div>
<Separator />
<div className="overflow-x-auto">
<Table>
<TableHeader>
<TableRow>
<TableHead className="w-[25%]">Supplier</TableHead>
<TableHead className="w-[15%]">Region</TableHead>
<TableHead className="w-[20%]">Sector</TableHead>
<TableHead className="w-[20%]">AI Estimate</TableHead>
<TableHead className="w-[20%]">Confidence</TableHead>
</TableRow>
</TableHeader>
<TableBody>
{rows.map((r) => (
<TableRow key={r.id} className="align-middle">
<TableCell className="font-medium">{r.supplier}</TableCell>
<TableCell>{r.region}</TableCell>
<TableCell className="capitalize">{r.sector}</TableCell>
<TableCell>
<a href="#" onClick={(e) => e.preventDefault()} className="font-semibold text-sky-700 hover:underline">
{formatNumber(r.aiEstimate)} tCO₂e
</a>
</TableCell>
<TableCell>
<ConfidenceBar value={r.confidence} />
</TableCell>
</TableRow>
))}
</TableBody>
</Table>
</div>
</CardContent>
</Card>
);
});