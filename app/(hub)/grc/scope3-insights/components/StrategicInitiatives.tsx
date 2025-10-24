// app/(hub)/grc/scope3-insights/components/StrategicInitiatives.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import * as React from "react";
import type { Recommendations } from "./types";

export const StrategicInitiatives = React.memo(function StrategicInitiatives({
  data,
}: { data: Pick<Recommendations, "strategic"> }) {
  const items = data.strategic ?? [];

  return (
    <Card className="shadow-none">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">Strategic Initiatives</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-xl border border-cyan-200/60 bg-cyan-50/80 p-4 dark:border-cyan-900/30 dark:bg-cyan-900/20">
          <ul className="space-y-3">
            {items.map((it) => (
              <li key={it.id} className="flex items-start gap-2 text-sm">
                <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-600/90 text-white">
                  <span className="size-1.5 rounded-full bg-white" />
                </span>
                <span className="text-foreground">{it.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
});
