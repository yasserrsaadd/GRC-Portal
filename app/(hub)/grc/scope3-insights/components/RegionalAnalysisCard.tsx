"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { LineChart } from "lucide-react";
import * as React from "react";
import type { RegionalAnalysis } from "../lib/insights";

function formatNumber(n: number) {
  try {
    return new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(n);
  } catch {
    return String(n);
  }
}

export const RegionalAnalysisCard = React.memo(function RegionalAnalysisCard({
  data,
}: { data: RegionalAnalysis }) {
  // max for bar scaling
  const max = React.useMemo(
    () => Math.max(...data.emissionsByRegion.map((d) => d.emissions), 1),
    [data.emissionsByRegion]
  );

  return (
    <Card className="shadow-none gap-2">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-2xl text-primary font-bold">
          <LineChart className="size-5 text-primary" />
          Regional Analysis
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Emissions by Region */}
        <section className="space-y-2" aria-labelledby="by-region">
          <h3 id="by-region" className="text-base font-semibold">
            Emissions by Region
          </h3>
          <ul className="space-y-2">
            {data.emissionsByRegion.map((item) => {
              const widthPct = Math.min(
                100,
                Math.max(2, Math.round((item.emissions / max) * 100))
              );

              return (
                <li key={item.region} className="flex items-center gap-3">
                  <div className="min-w-0 flex-1 text-sm font-medium">
                    {item.region}{" "}
                    <span className="text-muted-foreground">
                      ({item.suppliersCount} suppliers)
                    </span>
                  </div>
                  <div className="w-52">
                    <div className="h-2 rounded-full bg-muted relative">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-primary"
                        style={{ width: `${widthPct}%` }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  <div className="w-20 text-right text-sm font-medium">
                    {formatNumber(item.emissions)}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <Separator />

        {/* Grid Intensity Reference */}
        <section className="space-y-2" aria-labelledby="grid-intensity">
          <h3 id="grid-intensity" className="text-sm font-medium">
            Regional Grid Intensity Reference
            <span className="block text-xs font-normal text-muted-foreground">
              Grid emission factors used in AI estimates (kgCO₂/kWh)
            </span>
          </h3>
          <div className="w-full">
            {data.gridIntensity.map((g) => (
              <div
                key={g.region}
                className="flex items-center justify-between w-full flex-1 text-sm"
              >
                <span className="truncate font-medium">{g.region}</span>
                <span className="text-muted-foreground font-medium">{g.factor}</span>
              </div>
            ))}
          </div>
        </section>
      </CardContent>
    </Card>
  );
});
