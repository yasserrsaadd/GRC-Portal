"use client";

import * as api from "@/lib/api";
import {
  CompanyAsset,
  DepartmentProject,
  EmissionSourceData,
  PaginatedManualData,
  Specificity
} from "@/lib/types/collect.types";
import { useQuery } from "@tanstack/react-query";

// FIX: Robustly handle module exports (ESM/CJS)
const Requests = (api as any).default || api;

// API function to fetch all departments
const fetchDepartments = async (): Promise<DepartmentProject[]> => {
  const response = await Requests.Auth.get("/organizations/current/departments");
  const data = response.data || response;
  return (data?.departments && Array.isArray(data.departments)) ? data.departments : [];
};

const fetchAllAssets = async (): Promise<CompanyAsset[]> => {
  const response = await Requests.S2.get("/carbon-factors/get-all-company-assets");
  const assetsData = response.data || response;
  return Array.isArray(assetsData) ? assetsData : [];
};


export const useDepartmentsAndAssets = () => {
  return useQuery({
    queryKey: ['departmentsAndAssets'],
    queryFn: async () => {
      const [allAssets, allDepartments] = await Promise.all([
        fetchAllAssets(),
        fetchDepartments()
      ]);

      const departmentsWithAssets = allDepartments.filter(dept =>
        allAssets.some(asset => asset.projectIds?.includes(dept.id))
      );

      return { allAssets, departmentsWithAssets };
    },
    staleTime: 5 * 60 * 1000,
  });
};

const fetchEmissionSources = async (assetId: number): Promise<EmissionSourceData> => {
  const { data } = await Requests.S2.get(
    `/carbon-factors/get-items-associated-with-company-asset`,
    { headers: { "company-asset-id": assetId } }
  );
  return data;
};

export const useEmissionSources = (assetId: number | null | undefined) => {
  return useQuery({
    queryKey: ['emissionSources', assetId],
    queryFn: () => fetchEmissionSources(assetId!), 
    enabled: !!assetId,
  });
};

const fetchManualTableData = async (page: number): Promise<PaginatedManualData> => {
  const { data } = await Requests.S2.get(
    `/admin/list-company-input-records?page=${page}&perPage=10`,
    { headers: { inputType: "manual" } }
  );
  // Ensure we always return a valid structure even if API returns no data
  return data.message === "No data sets found" ? { datasets: [], pagination: { page:1, per_page: 10, total: 0, has_next: false, has_prev: false } } : data;
};


export const useManualTableData = (page: number) => {
  return useQuery({
    queryKey: ['manualTableData', page],
    queryFn: () => fetchManualTableData(page),
    placeholderData: (previousData) => previousData, // Keeps old data visible while new page loads
  });
};


const fetchItemSpecificities = async (): Promise<Specificity> => {
    const { data } = await Requests.S2.get("/carbon-factors/get_item_specificities");
    return data;
};

export const useItemSpecificities = () => {
    return useQuery({
        queryKey: ['itemSpecificities'],
        queryFn: fetchItemSpecificities,
        staleTime: Infinity, // This data rarely changes, so cache it indefinitely
    });
};
