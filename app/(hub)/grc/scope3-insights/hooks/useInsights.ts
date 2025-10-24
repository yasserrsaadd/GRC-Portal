"use client";
import { useCallback, useEffect, useMemo } from "react";
import { useShallow } from "zustand/react/shallow";
import { useInsightsStore } from "../lib/insights.store";

type UseInsightsOptions = {
    refreshOnFocus?: boolean;
    refreshOnVisibility?: boolean;
    staleTime?: number;
    fetchOnMount?: boolean;
};

export function useInsights(opts?: UseInsightsOptions) {

    const selector = useCallback(
        (s: ReturnType<typeof useInsightsStore.getState>) => ({
            data: s.data,
            status: s.status,
            error: s.error,
            lastFetched: s.lastFetched,
            fetch: s.fetch,
            refetch: s.refetch,
        }),
        []
    );


    const { data, status, error, lastFetched, fetch, refetch } =
        useInsightsStore(useShallow(selector));

    const staleTime = opts?.staleTime;
    const fetchOnMount = opts?.fetchOnMount ?? true;
    const refreshOnFocus = opts?.refreshOnFocus ?? true;
    const refreshOnVisibility = opts?.refreshOnVisibility ?? true;


    useEffect(() => {
        if (!fetchOnMount) return;
        void fetch({ respectStaleTime: true, staleTime });
    }, [fetchOnMount, staleTime, fetch]);

    // Refresh on window focus
    useEffect(() => {
        if (!refreshOnFocus) return;
        const onFocus = () => void refetch({});
        window.addEventListener("focus", onFocus);
        return () => window.removeEventListener("focus", onFocus);
    }, [refreshOnFocus, refetch]);

    // Refresh on tab visibility
    useEffect(() => {
        if (!refreshOnVisibility) return;
        const onVis = () => {
            if (document.visibilityState === "visible") void refetch({});
        };
        document.addEventListener("visibilitychange", onVis);
        return () => document.removeEventListener("visibilitychange", onVis);
    }, [refreshOnVisibility, refetch]);

    const isLoading = status === "loading" && !data;
    const isValidating = status === "loading" && !!data;
    const isError = status === "error";


    return useMemo(
        () => ({
            data,
            isLoading,
            isValidating,
            isError,
            error,
            lastFetched,
            fetch: (args?: { force?: boolean }) =>
                args?.force ? refetch({}) : fetch({ respectStaleTime: true, staleTime }),
            refetch: () => refetch({}),
        }),
        [data, isLoading, isValidating, isError, error, lastFetched, fetch, refetch, staleTime]
    );
}
