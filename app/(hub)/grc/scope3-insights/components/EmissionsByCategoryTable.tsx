"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { CategoryRow } from "../lib/insights";


function formatNumber(n: number) {
  try {
    return new Intl.NumberFormat(undefined, {
      maximumFractionDigits: 1,
    }).format(n);
  } catch {
    return String(n);
  }
}

export const EmissionsByCategoryTable = React.memo(function EmissionsByCategoryTable({
  rows,
}: {
  rows: ReadonlyArray<CategoryRow>;
}) {
  const hasRows = rows.length > 0;

  return (
    <Card className="shadow-none">
      <CardContent className="p-0">
        <div className="p-4 text-2xl font-bold text-primary">Emissions by Category</div>
        <Separator />
        <div className="overflow-x-auto">
          <Table>
            <caption className="sr-only">
              Emissions by category including category name, emissions in tCO2e, percent of total, and suppliers.
            </caption>
            <TableHeader>
              <TableRow>
                <TableHead className="p-6">Category</TableHead>
                <TableHead className="text-right p-6">Emissions (tCO₂e)</TableHead>
                <TableHead className="text-right p-6">% of Total</TableHead>
                <TableHead className="text-right p-6">Suppliers</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {hasRows ? (
                rows.map((r) => (
                  <TableRow key={r.name}>
                    <TableCell className="font-medium p-6">{r.name}</TableCell>
                    <TableCell className="text-right p-6">{formatNumber(r.emissions)}</TableCell>
                    <TableCell className="text-right p-6">
                      {typeof r.sharePct === "number" ? `${r.sharePct}%` : r.sharePct}
                    </TableCell>
                    <TableCell className="text-right p-6">{r.suppliers}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-sm text-muted-foreground p-6">
                    No data
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
});
