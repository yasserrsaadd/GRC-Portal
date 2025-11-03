/* eslint-disable no-unused-vars */
import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { type DashboardData, fetchInsights } from "./insights";


type Status = "idle" | "loading" | "success" | "error";

type FetchArgs = {
  force?: boolean;
  respectStaleTime?: boolean;
  staleTime?: number;
};

type InsightsState = {
  data: Readonly<DashboardData> | null;
  status: Status;
  error: Error | null;
  lastFetched: number | null;
  staleTime: number;
  inFlight: boolean;
  inFlightPromise?: Promise<Readonly<DashboardData>>;
  controller?: AbortController;

  fetch: (args?: FetchArgs) => Promise<Readonly<DashboardData>>;
  refetch: (args?: Omit<FetchArgs, "respectStaleTime">) => Promise<Readonly<DashboardData>>;
};

const DEFAULT_STALE_TIME = 60_000;

export const useInsightsStore = create<InsightsState>()(
  subscribeWithSelector((set, get) => ({
    data: null,
    status: "idle",
    error: null,
    lastFetched: null,
    staleTime: DEFAULT_STALE_TIME,
    inFlight: false,
    controller: undefined,

    async fetch(args) {
      const { force = false, respectStaleTime = true, staleTime } = args ?? {};
      const now = Date.now();
      const s = get();
      const effectiveStale = staleTime ?? s.staleTime;

      if (!force && respectStaleTime && s.data && s.lastFetched && now - s.lastFetched < effectiveStale) {
        return s.data;
      }

      if (s.inFlight && s.inFlightPromise) return s.inFlightPromise;

      if (s.controller) {
        try { s.controller.abort(); } catch {}
      }
      const controller = new AbortController();

      set({ status: "loading", error: null, inFlight: true, controller });

      const p = fetchInsights({ signal: controller.signal })
        .then((raw) => {
          const frozen = Object.freeze(raw) as Readonly<DashboardData>;
          set({
            data: frozen,
            status: "success",
            error: null,
            lastFetched: Date.now(),
            inFlight: false,
            inFlightPromise: undefined,
            controller: undefined,
          });
          return frozen;
        })
        .catch((err: unknown) => {
          const aborted = (err as any)?.name === "CanceledError" || (err as any)?.name === "AbortError";
          const hasData = !!get().data;

          set({
            status: aborted && hasData ? "success" : "error",
            error: aborted && hasData ? null : (err as Error),
            inFlight: false,
            inFlightPromise: undefined,
            controller: undefined,
          });

          if (hasData) return get().data as Readonly<DashboardData>;
          throw err;
        });

      set({ inFlightPromise: p });
      return p;
    },

    async refetch(args) {
      return get().fetch({ ...(args ?? {}), force: true, respectStaleTime: false });
    },
  }))
);
