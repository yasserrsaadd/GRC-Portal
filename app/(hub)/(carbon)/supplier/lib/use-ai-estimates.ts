"use client";
import axios from "axios";
import * as React from "react";
import type { SupplierEstimate } from "./types";

export function useAiEstimates(fetchUrl?: string, fallback: ReadonlyArray<SupplierEstimate> = []) {
    const [rows, setRows] = React.useState<ReadonlyArray<SupplierEstimate>>(fallback);
    const [loading, setLoading] = React.useState<boolean>(!!fetchUrl);
    const [error, setError] = React.useState<string | null>(null);


    React.useEffect(() => {
        if (!fetchUrl) return;
        let cancelled = false;
        setLoading(true);
        axios
            .get<ReadonlyArray<SupplierEstimate>>(fetchUrl)
            .then((res) => {
                if (cancelled) return;
                const data = Array.isArray(res.data) ? res.data : [];
                setRows(data);
                setError(null);
            })
            .catch((err) => {
                if (cancelled) return;
                setError(err?.message ?? "Failed to load data");
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });
        return () => {
            cancelled = true;
        };
    }, [fetchUrl]);


    return { rows, loading, error } as const;
}