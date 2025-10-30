"use client";

import { BadgeCheck, Inbox } from "lucide-react";
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Recommendations } from "../lib/insights";

export const ActionableRecommendations = React.memo(function ActionableRecommendations({
  data,
}: { data: Recommendations }) {
  const immediate = data?.immediate ?? [];
  const hasImmediate = immediate.length > 0;

  return (
    <Card className="shadow-none gap-3">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-xl font-bold">
          <BadgeCheck className="size-5 text-primary" aria-hidden="true" />
          Actionable Recommendations
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <section aria-labelledby="immediate-actions" className="rounded-lg bg-muted/30">
          <div className="px-4 py-3 text-base font-medium" id="immediate-actions">
            Immediate Actions
          </div>

          {hasImmediate ? (
            <ul className="p-4 space-y-2">
              {immediate.map((r) => (
                <li
                  key={r.id}
                  className="flex items-start gap-2 rounded-md border-strong border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-900/30 dark:bg-emerald-900/20 dark:text-emerald-300"
                >
                  <span
                    className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{r.label}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div
              className="p-4 flex items-center gap-3 text-sm text-muted-foreground"
              role="note"
              aria-live="polite"
              data-empty="immediate"
            >
              <Inbox className="size-4" aria-hidden="true" />
              <span>No immediate actions at this time.</span>
            </div>
          )}
        </section>
      </CardContent>
    </Card>
  );
});
