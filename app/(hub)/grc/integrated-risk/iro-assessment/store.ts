'use client';

import Requests from '@/lib/api';
import { IRiskResponse } from '@/lib/types/integrated-risk-iro.types';
import { create } from 'zustand';
import type { AppetiteStatus, HeatCell } from './types';

const MOCK_HEATMAP: HeatCell[] = [
  // row Impact 5 (أعلى صف)
  { id: 'i5-l1', likelihood: 1, impact: 5, count: 5, severity: 'high', label: 'Medium' },
  { id: 'i5-l2', likelihood: 2, impact: 5, count: 10, severity: 'high', label: 'High' },
  { id: 'i5-l3', likelihood: 3, impact: 5, count: 15, severity: 'extreme', label: 'Extreme' },
  { id: 'i5-l4', likelihood: 4, impact: 5, count: 20, severity: 'extreme', label: 'Extreme' },
  { id: 'i5-l5', likelihood: 5, impact: 5, count: 25, severity: 'extreme', label: 'Extreme' },

  // Impact 4
  { id: 'i4-l1', likelihood: 1, impact: 4, count: 4, severity: 'medium', label: 'Medium' },
  { id: 'i4-l2', likelihood: 2, impact: 4, count: 8, severity: 'high', label: 'High' },
  { id: 'i4-l3', likelihood: 3, impact: 4, count: 12, severity: 'extreme', label: 'Extreme' },
  { id: 'i4-l4', likelihood: 4, impact: 4, count: 16, severity: 'extreme', label: 'Extreme' },
  { id: 'i4-l5', likelihood: 5, impact: 4, count: 20, severity: 'extreme', label: 'Extreme' },

  // Impact 3
  { id: 'i3-l1', likelihood: 1, impact: 3, count: 3, severity: 'medium', label: 'Medium' },
  { id: 'i3-l2', likelihood: 2, impact: 3, count: 6, severity: 'medium', label: 'Medium' },
  { id: 'i3-l3', likelihood: 3, impact: 3, count: 9, severity: 'high', label: 'High' },
  { id: 'i3-l4', likelihood: 4, impact: 3, count: 12, severity: 'high', label: 'High' },
  { id: 'i3-l5', likelihood: 5, impact: 3, count: 15, severity: 'extreme', label: 'Extreme' },

  // Impact 2
  { id: 'i2-l1', likelihood: 1, impact: 2, count: 2, severity: 'low', label: 'Low' },
  { id: 'i2-l2', likelihood: 2, impact: 2, count: 4, severity: 'medium', label: 'Medium' },
  { id: 'i2-l3', likelihood: 3, impact: 2, count: 6, severity: 'medium', label: 'Medium' },
  { id: 'i2-l4', likelihood: 4, impact: 2, count: 8, severity: 'high', label: 'High' },
  { id: 'i2-l5', likelihood: 5, impact: 2, count: 10, severity: 'high', label: 'High' },

  // Impact 1 (أقل صف)
  { id: 'i1-l1', likelihood: 1, impact: 1, count: 1, severity: 'low', label: 'Low' },
  { id: 'i1-l2', likelihood: 2, impact: 1, count: 2, severity: 'low', label: 'Low' },
  { id: 'i1-l3', likelihood: 3, impact: 1, count: 3, severity: 'medium', label: 'Medium' },
  { id: 'i1-l4', likelihood: 4, impact: 1, count: 4, severity: 'medium', label: 'Medium' },
  { id: 'i1-l5', likelihood: 5, impact: 1, count: 5, severity: 'medium', label: 'Medium' },
];
interface RiskState {
  risks: IRiskResponse[];
  page: number;
  totalPages: number;
  loading: boolean;
  error: any;
  heatmap: HeatCell[];
  selectedCellId?: string;
  appetiteFilter: AppetiteStatus | 'all';

  getAllRisks: (params: string) => Promise<void>;
  setSelectedCellId: (id?: string) => void;
  setAppetiteFilter: (status: AppetiteStatus | 'all') => void;
}
export const useRiskStore = create<RiskState>((set) => ({
  risks: [],
  page: 1,
  totalPages: 0,
  loading: false,
  error: null,
  heatmap: MOCK_HEATMAP,
  selectedCellId: undefined,
  appetiteFilter: 'all',
  setSelectedCellId: (id) => set({ selectedCellId: id }),
  setAppetiteFilter: (status) => set({ appetiteFilter: status }),
  getAllRisks: async (params: string) => {
    set({ loading: true });
    try {
      const res = await Requests.S3.getAllRisks(params);
      console.log('🚀 ~ getRisks ~ res:', res);
      if (res) {
        set({ risks: res.data, totalPages: res.totalPages });
      }
    } catch (er) {
      set({ error: er });
    } finally {
      set({ loading: false });
    }
  },
}));
