"use client";

import { Card, CardContent } from "@/components/ui/card";
import * as React from "react";

type KpiProps = {
  title: string;
  value: string;
  accent: "teal" | "green" | "red" | "violet";
};

function formatNumber(n: number) {
  try {
    return new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(n);
  } catch {
    return String(n);
  }
}

function normalizePct(n: number) {
  const isRatio = n >= 0 && n <= 1;
  const val = isRatio ? n * 100 : n;
  return `${formatNumber(val)}%`;
}

const ACCENT_STYLES: Record<
  KpiProps["accent"],
  { ring: string; container: string }
> = {
  teal: {
    ring: "ring-accent/30",
    container: "bg-accent/10 text-accent",
  },
  green: {
    ring: "ring-success/30",
    container: "bg-success-soft text-success",
  },
  red: {
    ring: "ring-danger/30",
    container: "bg-danger-soft text-danger",
  },
  violet: {
    ring: "ring-secondary/30",
    container: "bg-secondary/10 text-secondary",
  },
};

const KpiCard = React.memo(function KpiCard({ title, value, accent }: KpiProps) {
  const styles = ACCENT_STYLES[accent];

  return (
    <Card className={`shadow-none ring-1 ring-border ${styles.ring} ${styles.container} py-2`}>
      <CardContent className="p-3 flex flex-col justify-center gap-y-2">
        <div className="text-base text-muted-foreground">{title}</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">{value}</div>
      </CardContent>
    </Card>
  );
});

export const KpiRow = React.memo(function KpiRow({
  data,
}: {
  data: {
    totalScope3: number;
    primaryCoveragePct: number;
    avgAiConfidencePct: number;
    activeCategories: number;
  };
}) {
  const items = React.useMemo(
    () => [
      {
        title: "Total Scope 3 Emissions (tCO₂e)",
        value: formatNumber(data.totalScope3),
        accent: "teal" as const,
      },
      {
        title: "Primary Data Coverage",
        value: normalizePct(data.primaryCoveragePct),
        accent: "green" as const,
      },
      {
        title: "Avg AI Confidence",
        value: normalizePct(data.avgAiConfidencePct),
        accent: "red" as const,
      },
      {
        title: "Active Categories",
        value: String(data.activeCategories),
        accent: "violet" as const,
      },
    ],
    [data]
  );

  return (
    <section aria-label="Key metrics" className="grid grid-cols-1 gap-4 md:grid-cols-4">
      {items.map((k) => (
        <KpiCard key={k.title} title={k.title} value={k.value} accent={k.accent} />
      ))}
    </section>
  );
});
