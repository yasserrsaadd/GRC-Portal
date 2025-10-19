
"use client";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import * as React from "react";
import { api } from "../../lib/api";
import type {
    ApiSupplier,
    ApiSuppliersResponse,
    EmissionsEstimatorProps,
    SupplierEstimate,
} from "../../lib/types";
import { totalAi } from "../../lib/utils";
import { ResultsTable } from "./ResultsTable";
import { SummaryBanner } from "./SummaryBanner";

const STATIC_SAMPLE: ReadonlyArray<SupplierEstimate> = [
  { id: "1", supplier: "User", region: "EG", sector: "test", aiEstimate: 27500, confidence: 75 },
  { id: "2", supplier: "User", region: "Benin", sector: "test", aiEstimate: 27500, confidence: 45 },
  { id: "3", supplier: "test", region: "Benin", sector: "test", aiEstimate: 27500, confidence: 90 },
] as const;

function normalizeToEstimate(row: ApiSupplier): SupplierEstimate {
  const isActual = typeof row.actual_emission === "number" && Number.isFinite(row.actual_emission);
  const isAi = typeof row.ai_emission === "number" && Number.isFinite(row.ai_emission);
  const aiEstimate = isActual ? Number(row.actual_emission) : isAi ? Number(row.ai_emission) : 0;
  const confidence =
    typeof row.confidence === "number" ? Math.max(0, Math.min(100, Math.round(row.confidence))) : 0;

  return {
    id: row.id,
    supplier: row.name,
    region: row.region,
    sector: row.sector,
    aiEstimate,
    confidence,
  };
}

export default function EmissionsEstimator({
  endpoint = "suppliers/",
  initialData = STATIC_SAMPLE,
  className,
}: EmissionsEstimatorProps) {
  const [rows, setRows] = React.useState<ReadonlyArray<SupplierEstimate>>(initialData);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);
  const [noneWithEstimates, setNoneWithEstimates] = React.useState<boolean>(false);
  const [total, setTotal] = React.useState<number>(totalAi(initialData));

  const rowsRef = React.useRef(rows);
  React.useEffect(() => {
    rowsRef.current = rows;
  }, [rows]);

  React.useEffect(() => {
    const controller = new AbortController();
    let isActive = true;
    const MIN_LOAD_MS = 300;
    const start = Date.now();

    (async () => {
      try {
        setLoading(true);
        setError(null);

        const normalizedPath = endpoint.replace(/^\/+/, "");
        const res = await api.get<ApiSuppliersResponse>(normalizedPath, {
          signal: controller.signal,
        });

        const apiRows = (res.data?.data?.suppliers ?? []) as readonly ApiSupplier[];

        const normalizedAll = apiRows.map(normalizeToEstimate);
        const visible = normalizedAll.filter((r) => Number.isFinite(r.aiEstimate) && r.aiEstimate > 0);

        if (!isActive) return;

        setNoneWithEstimates(apiRows.length > 0 && visible.length === 0);

        const computedTotal = totalAi(visible);
        setTotal(computedTotal);

        const prev = rowsRef.current;
        const same =
          prev.length === visible.length &&
          prev.every((p, i) =>
            p.id === visible[i].id &&
            p.supplier === visible[i].supplier &&
            p.region === visible[i].region &&
            p.sector === visible[i].sector &&
            p.aiEstimate === visible[i].aiEstimate &&
            p.confidence === visible[i].confidence
          );

        if (!same) setRows(visible);
      } catch (e: any) {
        if (!isActive) return;
        if (e?.code === "ERR_CANCELED" || e?.name === "CanceledError") return;
        setError(e?.message || "Failed to load data");
      } finally {
        const elapsed = Date.now() - start;
        const delay = Math.max(0, MIN_LOAD_MS - elapsed);
        setTimeout(() => {
          if (isActive) setLoading(false);
        }, delay);
      }
    })();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [endpoint]);

  return (
    <section className={cn("space-y-3", className)} aria-label="AI Emissions Estimator">
      {/* summary banner */}
      {loading ? null : <SummaryBanner total={total} />}

      {error ? (
        <Card className="border-destructive/40" role="alert" aria-live="polite">
          <CardContent className="p-4 text-sm text-destructive">{error}</CardContent>
        </Card>
      ) : null}

      {loading ? (
        <Card aria-busy="true" aria-live="polite">
          <CardContent className="p-4 text-sm text-muted-foreground">Loading estimates…</CardContent>
        </Card>
      ) : rows.length === 0 ? (
        <Card className="border-sky-200 bg-sky-50/50">
          <CardContent className="p-4 text-sm text-sky-900">
            {noneWithEstimates
              ? "All suppliers currently lack actual or AI-estimated emissions — nothing to display in the table."
              : "No supplier data available to display at this time."}
          </CardContent>
        </Card>
      ) : (
        <ResultsTable rows={rows} />
      )}
    </section>
  );
}
