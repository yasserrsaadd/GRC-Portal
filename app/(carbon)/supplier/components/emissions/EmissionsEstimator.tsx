"use client";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import axios from "axios";
import Cookies from "js-cookie";
import * as React from "react";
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

function hasActualEmission(row: ApiSupplier): row is ApiSupplier & { actual_emission: number } {
    return typeof row.actual_emission === "number" && Number.isFinite(row.actual_emission);
}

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
    endpoint = "https://apigetaway-staging.sustaingrc.com/carbon-system/suppliers/",
    initialData = STATIC_SAMPLE,
    className,
}: EmissionsEstimatorProps) {
    const [rows, setRows] = React.useState<ReadonlyArray<SupplierEstimate>>(initialData);
    const [loading, setLoading] = React.useState<boolean>(true);
    const [error, setError] = React.useState<string | null>(null);
    const [noneWithActual, setNoneWithActual] = React.useState<boolean>(false);
    const [total, setTotal] = React.useState<number>(totalAi(initialData));

    const rowsRef = React.useRef(rows);
    React.useEffect(() => {
        rowsRef.current = rows;
    }, [rows]);

    React.useEffect(() => {
        const controller = new AbortController();
        let isActive = true;

        (async () => {
            try {
                setLoading(true);
                setError(null);

                const token = Cookies.get("accessToken");
                const res = await axios.get<ApiSuppliersResponse>(endpoint, {
                    signal: controller.signal,
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json",
                        ...(token ? { Authorization: `Bearer ${token}` } : {}),
                    },
                });

                const apiRows = (res.data?.data?.suppliers ?? []) as readonly ApiSupplier[];

                const filteredApi = apiRows.filter(hasActualEmission);

                const totals = res.data?.data;
                const apiTotal =
                    typeof totals?.total_ai_estimated_emission === "number" &&
                        Number.isFinite(totals.total_ai_estimated_emission)
                        ? totals.total_ai_estimated_emission
                        : 0;

                if (isActive) {
                    setNoneWithActual(apiRows.length > 0 && filteredApi.length === 0);
                    setTotal(apiTotal);
                }

                const normalized: ReadonlyArray<SupplierEstimate> = filteredApi.map(normalizeToEstimate);
                if (!isActive) return;

                const prev = rowsRef.current;
                const same =
                    prev.length === normalized.length &&
                    prev.every((p, i) =>
                        p.id === normalized[i].id &&
                        p.supplier === normalized[i].supplier &&
                        p.region === normalized[i].region &&
                        p.sector === normalized[i].sector &&
                        p.aiEstimate === normalized[i].aiEstimate &&
                        p.confidence === normalized[i].confidence
                    );

                if (!same) setRows(normalized);
            } catch (e: any) {
                if (e?.code === "ERR_CANCELED" || e?.name === "CanceledError") return;
                setError(e?.message || "Failed to load data");
            } finally {
                if (isActive) setLoading(false);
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
                        {noneWithActual
                            ? "All suppliers currently lack an actual emission value — nothing to display in the table."
                            : "No supplier data available to display at this time."}
                    </CardContent>
                </Card>
            ) : (
                <ResultsTable rows={rows} />
            )}
        </section>
    );
}
