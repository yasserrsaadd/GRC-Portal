
import axios from "axios";
import Cookies from "js-cookie";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ApiSuppliersResponse } from "../lib/types";

export type SuppliersStats = {
    totalSuppliers: number;
    dataReceived: number;
    estimatedCO2e: number;
};

export function useSuppliersStats(endpoint: string) {
    const [stats, setStats] = useState<SuppliersStats | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<unknown>(null);

    const token = Cookies.get("accessToken");
    const controllerRef = useRef<AbortController | null>(null);

    const fetchStats = useCallback(async () => {
        controllerRef.current?.abort();
        const controller = new AbortController();
        controllerRef.current = controller;

        setLoading(true);
        setError(null);

        try {
            const resp = await axios.get<ApiSuppliersResponse>(endpoint, {
                signal: controller.signal,
                headers: {
                    "Content-Type": "application/json",
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
            });

            const d = resp.data?.data;
            const mapped: SuppliersStats = {
                totalSuppliers: d?.total_suppliers ?? 0,
                dataReceived: d?.total_data_received ?? 0,
                estimatedCO2e: d?.total_ai_estimated_emission ?? 0,
            };

            setStats(mapped);
        } catch (err: any) {
            if (axios.isCancel?.(err) || err?.name === "CanceledError") return;
            setError(err);
            setStats(null);
        } finally {
            setLoading(false);
            controllerRef.current = null;
        }
    }, [endpoint, token]);

    useEffect(() => {
        fetchStats();
        return () => controllerRef.current?.abort();
    }, [fetchStats]);

    const value = useMemo(
        () => ({ stats, loading, error, refetch: fetchStats }),
        [stats, loading, error, fetchStats]
    );

    return value;
}
