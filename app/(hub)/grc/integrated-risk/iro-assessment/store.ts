'use client';

import Requests from '@/lib/api';
import { IRiskResponse } from '@/lib/types/integrated-risk-iro.types';
import { create } from 'zustand';
import type { AppetiteStatus } from './types';

interface RiskState {
  risks: IRiskResponse[];
  page: number;
  totalPages: number;
  loading: boolean;
  error: any;
  selectedCellId?: string;
  appetiteFilter: AppetiteStatus | 'all';
  deleteLoading: boolean;
  calcRisk: number;
  attachments: File[];
  allRisks: IRiskResponse[];
  currentFilter: string;
  riskOwners: { itemName: string; value: string }[];

  getRiskOwners: () => Promise<void>;
  getAllRisks: (params: string) => Promise<void>;
  setSelectedCellId: (id?: string) => void;
  setAppetiteFilter: (status: AppetiteStatus | 'all') => void;
  deleteRisk: (id: string, refreshParams?: string) => Promise<void>;
  setPage: (page: number) => void;
  goToPage: (page: number, searchQuery?: string) => Promise<void>;
  setCalcRisk: (risk: number) => void;
  setAttachments: (files: File[]) => void;
  getRisks: () => Promise<void>;
  setCurrentFilter: (filter: string) => void;
}
export const useRiskStore = create<RiskState>((set, get) => ({
  risks: [],
  page: 1,
  totalPages: 0,
  loading: false,
  error: null,
  deleteLoading: false,
  selectedCellId: undefined,
  appetiteFilter: 'all',
  calcRisk: 0,
  residualRisk: 0,
  controlEffectiveness: 0,
  attachments: [],
  allRisks: [],
  currentFilter: '',
  riskOwners: [],

  getRiskOwners: async () => {
    set({ loading: true });
    try {
      const res = await Requests.Auth.getAllUsers();
      if (res) {
        set({
          riskOwners: res.data.users.map((user: any) => {
            return {
              itemName: user.name,
              value: String(user.id),
            };
          }),
        });
      }
      console.log(res);
    } catch (er) {
      set({ error: er });
    } finally {
      set({ loading: false });
    }
  },
  setAttachments: (files) => set({ attachments: files }),
  setCalcRisk: (risk) => set({ calcRisk: risk }),
  setSelectedCellId: (id) => set({ selectedCellId: id }),
  setAppetiteFilter: (status) => set({ appetiteFilter: status }),
  setCurrentFilter: (filter) => set({ currentFilter: filter }),
  getAllRisks: async (params: string) => {
    set({ loading: true });
    try {
      const res = await Requests.S3.getAllRisks(`limit=10&${params}`);
      if (res) {
        set({ risks: res.data, totalPages: res.totalPages });
      }
    } catch (er) {
      set({ error: er });
    } finally {
      set({ loading: false });
    }
  },
  getRisks: async () => {
    set({ loading: true });
    try {
      const res = await Requests.S3.getAllRisks('');
      if (res) {
        set({ allRisks: res.data });
      }
    } catch (er) {
      set({ error: er });
    } finally {
      set({ loading: false });
    }
  },
  setPage: (page: number) => {
    set({ page });
  },
  goToPage: async (page: number, searchQuery?: string) => {
    set({ page });
    const { getAllRisks } = useRiskStore.getState();
    const state = useRiskStore.getState();
    const searchParam = searchQuery ? `&search=${encodeURIComponent(searchQuery)}` : '';
    const filterParam = state.currentFilter ? `&${state.currentFilter}` : '';
    await getAllRisks(`page=${page}${searchParam}${filterParam}`);
  },
  deleteRisk: async (id: string, refreshParams?: string) => {
    set({ deleteLoading: true });
    try {
      const res: any = await Requests.S3.deleteRisk(id);
      if (res?.success) {
        // Refresh the risks list after successful deletion
        if (refreshParams) {
          const { getAllRisks } = useRiskStore.getState();
          await getAllRisks(refreshParams);
        }
      }
      set({ deleteLoading: false });
      return res;
    } catch (er) {
      set({ error: er });
      set({ deleteLoading: false });
    }
  },
}));
