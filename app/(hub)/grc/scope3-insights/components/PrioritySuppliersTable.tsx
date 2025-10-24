"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { TrendingUp } from "lucide-react";
import * as React from "react";
import type { PrioritySupplierRow } from "./types";

function formatNumber(n: number) {
  try {
    return new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(n);
  } catch {
    return String(n);
  }
}

const TypePill = React.memo(function TypePill({ type }: { type: "AI Est." | "Primary" }) {
  const cls =
    type === "Primary"
      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
      : "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300";
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${cls}`}>{type}</span>;
});

export const PrioritySuppliersTable = React.memo(function PrioritySuppliersTable({
  rows,
}: { rows: ReadonlyArray<PrioritySupplierRow> }) {
  return (
    <Card className="shadow-none">
      <CardContent className="p-0">
        <div className="flex items-center gap-2 p-4 text-sm font-medium">
          <TrendingUp className="size-5 text-primary" />
          <span className="text-2xl text-primary font-bold">Priority Suppliers</span>
           <span className="text-muted-foreground text-sm">(Top 5 by emissions)</span>
        </div>
        <Separator />
        <div className="overflow-x-auto">
          <Table>
            <caption className="sr-only">
              Priority suppliers with emissions, data type, annual spend and action.
            </caption>
            <TableHeader>
              <TableRow>
                <TableHead className="p-6">Supplier</TableHead>
                <TableHead className="text-right p-6">Emissions (tCO₂e)</TableHead>
                <TableHead className="p-6">Data Type</TableHead>
                <TableHead className="text-right p-6">Annual Spend</TableHead>
                <TableHead className="text-right p-6">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.name}>
                  <TableCell className="font-medium p-6">{r.name}</TableCell>
                  <TableCell className="text-center p-6">{formatNumber(r.emissions)}</TableCell>
                  <TableCell className="p-6"><TypePill type={r.dataType} /></TableCell>
                  <TableCell className="text-right p-6">{r.annualSpend == null ? "-" : formatNumber(r.annualSpend)}</TableCell>
                  <TableCell className="text-right text-muted-foreground p-6">{r.action}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
});
