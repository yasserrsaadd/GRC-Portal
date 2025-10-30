"use client";

import { CheckCircle2, TriangleAlert } from "lucide-react";
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import type { DataQuality, PriorityAction } from "../lib/insights";

export const DataQualityCard = React.memo(function DataQualityCard({
  data,
}: {
  data: DataQuality;
}) {
  const total = React.useMemo(
    () => data.suppliersWithActual + data.suppliersWithAI,
    [data.suppliersWithActual, data.suppliersWithAI]
  );

  const aiPct = React.useMemo(() => {
    const pct = total ? (data.suppliersWithAI / total) * 100 : 0;
    return Math.max(0, Math.min(100, pct));
  }, [data.suppliersWithAI, total]);

  return (
    <Card className="shadow-none gap-2">
      <CardHeader className="">
        <CardTitle className="text-2xl text-primary font-bold">Data Quality Assessment</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Coverage Breakdown */}
        <section aria-labelledby="coverage-heading" className="space-y-2">
          <h3 id="coverage-heading" className="text-base font-semibold">
            Coverage Breakdown
          </h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li className="flex items-center justify-between">
              <span>Suppliers with actual data</span>
              <span className="font-medium text-foreground">
                {data.suppliersWithActual}
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span>Suppliers with AI estimates</span>
              <span className="font-medium text-foreground">
                {data.suppliersWithAI}
              </span>
            </li>
          </ul>

          <div className="mt-2">
            <Progress value={aiPct} className="h-2" aria-label="AI estimate share" />
          </div>
        </section>

        <Separator />

        {/* Priority Actions */}
        <section aria-labelledby="priority-heading" className="space-y-3">
          <h3 id="priority-heading" className="text-base font-semibold">
            Priority Actions
          </h3>
          <div className="space-y-2">
            {data.priorityActions.map((a) => (
              <PriorityRow key={a.id} action={a} />
            ))}
          </div>
        </section>
      </CardContent>
    </Card>
  );
});

const PriorityRow = React.memo(function PriorityRow({
  action,
}: {
  action: PriorityAction;
}) {
  const isDanger = action.type === "danger";

  return (
    <div
      className={[
        "flex items-center gap-2 rounded-md border",
        isDanger
          ? "border-red-200 bg-red-50 text-red-700 dark:border-red-900/30 dark:bg-red-900/20 dark:text-red-300"
          : "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/30 dark:bg-emerald-900/20 dark:text-emerald-300",
      ].join(" ")}
    >
      <div className="grid place-items-center px-2">
        {isDanger ? (
          <TriangleAlert className="h-4 w-4" aria-hidden="true" />
        ) : (
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        )}
      </div>
      <p className="flex-1 py-2 text-sm">{action.label}</p>
      {/* <div className="px-2">
        <Badge variant="secondary" className="text-xs">
          Action
        </Badge>
      </div> */}
    </div>
  );
});
