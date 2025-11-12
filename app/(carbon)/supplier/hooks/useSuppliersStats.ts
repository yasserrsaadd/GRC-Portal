import axios from "axios";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { api } from "../lib/api";
import { useSupplierEvents } from "../lib/supplier-events";
import type { ApiSuppliersResponse } from "../lib/types";

export type SuppliersStats = {
  totalSuppliers: number;
  dataReceived: number;
  estimatedCO2e: number;
};

export function useSuppliersStats(endpoint: string) {
  const [stats, setStats] = useState<SuppliersStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<unknown>(null);

  const controllerRef = useRef<AbortController | null>(null);
  const seqRef = useRef(0);
  const version = useSupplierEvents((s) => s.version);

  const fetchStats = useCallback(async () => {

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    const mySeq = ++seqRef.current;

    setLoading(true);
    setError(null);

    try {
      const normalized = endpoint.replace(/^\/+/, "");

      const resp = await api.get<ApiSuppliersResponse>(normalized, {
        signal: controller.signal,
      });

      if (mySeq !== seqRef.current) return;

      const d = resp.data?.data;
      const mapped: SuppliersStats = {
        totalSuppliers: d?.total_suppliers ?? 0,
        dataReceived: d?.total_data_received ?? 0,
        estimatedCO2e: d?.total_ai_estimated_emission ?? 0,
      };

      setStats(mapped);
    } catch (err: any) {
      if (axios.isCancel?.(err) || err?.name === "CanceledError") return;
      if (mySeq !== seqRef.current) return;

      setError(err);
      setStats(null);
    } finally {
      if (mySeq !== seqRef.current) return;

      setLoading(false);
      controllerRef.current = null;
    }
  }, [endpoint]);

  useEffect(() => {
    fetchStats();
    return () => controllerRef.current?.abort();
  }, [fetchStats, version]);

  return useMemo(
    () => ({ stats, loading, error, refetch: fetchStats }),
    [stats, loading, error, fetchStats]
  );
}
