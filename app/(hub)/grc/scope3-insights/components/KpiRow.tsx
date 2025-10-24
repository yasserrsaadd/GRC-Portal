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
    return new Intl.NumberFormat(undefined, {
      maximumFractionDigits: 1,
    }).format(n);
  } catch {
    return String(n);
  }
}

function normalizePct(n: number) {
  const val = n > 1 ? n : n;
  return `${val}%`;
}

const KpiCard = React.memo(function KpiCard({ title, value, accent }: KpiProps) {
  const accentRing =
    accent === "teal"
      ? "ring-[#49c7b6]/40"
      : accent === "green"
        ? "ring-[#56d364]/40"
        : accent === "red"
          ? "ring-[#ff9aa2]/40"
          : "ring-[#8b7bff]/40";


  const background = accent === "teal"
    ? "bg-primary/5 text-[#359A9B]"
    : accent === "green"
      ? "bg-[#E6F7EA] text-[#0F842C]"
      : accent === "red"
        ? "bg-[#FFE9E966] text-[#EA0B0B]"
        : "bg-[#6750A414] text-[#CB30E0]";

  return (
    <Card className={`shadow-none ring-1 ring-border ${accentRing} ${background} py-2`}>
      <CardContent className="p-3 flex flex-col justify-center gap-y-2">
        <div className="text-base text-muted-foreground">{title}</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight">{value}</div>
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
        value: `${normalizePct(data.avgAiConfidencePct)}`,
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
    <section
      aria-label="Key metrics"
      className="grid grid-cols-1 gap-4 md:grid-cols-4"
    >
      {items.map((k) => (
        <KpiCard
          key={k.title}
          title={k.title}
          value={k.value}
          accent={k.accent}
        />
      ))}
    </section>
  );
});
