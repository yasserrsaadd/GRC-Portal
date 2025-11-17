"use client";
import Requests from "@/lib/api";
import { useCallback, useEffect, useState } from "react";

type StrategyOption = { value: string; label: string; risks: string[] };
type UserOption = { value: string; label: string };
type RiskOption = { code:string; riskTitle:string; riskScore:number; riskLevel:string };

type LoadingState = { strategies: boolean; users: boolean; risks: boolean };
type ErrorState = { strategies?: string; users?: string; risks?: string };

export function useEvaluationLookups() {
  const [strategies, setStrategies] = useState<StrategyOption[]>([]);
  const [usersOptions, setUsersOptions] = useState<UserOption[]>([]);
  const [risksOptions, setRisksOptions] = useState<RiskOption[]>([]);
  const [loading, setLoading] = useState<LoadingState>({ strategies: false, users: false, risks: false });
  const [error, setError] = useState<ErrorState>({});

  const fetchStrategies = useCallback(async () => {
    setLoading((l) => ({ ...l, strategies: true }));
    setError((e) => ({ ...e, strategies: undefined }));
    try {
      const response = await Requests.S3.getMitigationStrategyTypes();
      const mapped = (response.data || []).map((strategy: { id: string; name: string; risks: string[] }) => ({
        value: strategy.id,
        label: strategy.name,
        risks: strategy.risks,
      }));
      setStrategies(mapped);
    } catch (err) {
      setError((e) => ({ ...e, strategies: err instanceof Error ? err.message : "Failed to load strategies" }));
    } finally {
      setLoading((l) => ({ ...l, strategies: false }));
    }
  }, []);

  const fetchUsers = useCallback(async () => {
    setLoading((l) => ({ ...l, users: true }));
    setError((e) => ({ ...e, users: undefined }));
    try {
      const response = (await Requests.Audit.getUsers()) as { id: string | number; name: string }[];
      const mapped = (response || []).map((user) => ({ value: String(user.id), label: user.name }));
      setUsersOptions(mapped);
    } catch (err) {
      setError((e) => ({ ...e, users: err instanceof Error ? err.message : "Failed to load users" }));
    } finally {
      setLoading((l) => ({ ...l, users: false }));
    }
  }, []);

  const fetchRisks = useCallback(async () => {
    setLoading((l) => ({ ...l, risks: true }));
    setError((e) => ({ ...e, risks: undefined }));
    try {
      const response = (await Requests.S3.getAllRisks())
      const mapped = response.data as RiskOption[];
      setRisksOptions(mapped);
    } catch (err) {
      setError((e) => ({ ...e, risks: err instanceof Error ? err.message : "Failed to load risks" }));
    } finally {
      setLoading((l) => ({ ...l, risks: false }));
    }
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: Don't want to refetch on every render
  useEffect(() => {
    fetchStrategies();
    fetchUsers();
    fetchRisks();
  }, []);

  return {
    strategies,
    usersOptions,
    risksOptions,
    loading,
    error,
    refreshStrategies: fetchStrategies,
    refreshUsers: fetchUsers,
    refreshRisks: fetchRisks,
  };
}

export type UseEvaluationLookupsReturn = ReturnType<typeof useEvaluationLookups>;