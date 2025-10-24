"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BadgeCheck } from "lucide-react";
import * as React from "react";
import type { Recommendations } from "./types";

export const ActionableRecommendations = React.memo(function ActionableRecommendations({
  data,
}: { data: Recommendations }) {
  return (
    <Card className="shadow-none gap-3">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-xl font-bold">
          <BadgeCheck className="size-5 text-primary" />
          Actionable Recommendations
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <section aria-labelledby="immediate-actions" className="rounded-lg bg-muted/30">
          <div className="px-4 py-3 text-base font-medium" id="immediate-actions">Immediate Actions</div>
          <ul className="p-4 space-y-2">
            {data.immediate.map((r) => (
              <li
                key={r.id}
                className="flex items-start gap-2 rounded-md border-strong border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-900/30 dark:bg-emerald-900/20 dark:text-emerald-300"
              >
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                <span>{r.label}</span>
              </li>
            ))}
          </ul>
        </section>
      </CardContent>
    </Card>
  );
});
