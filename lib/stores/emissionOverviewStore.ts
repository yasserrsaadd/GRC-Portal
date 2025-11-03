import { create } from 'zustand';
import { ICarbonChartData } from '../types/carbon.types';
import Requests from '../api';

interface EmissionOverviewStore {
  data: ICarbonChartData | undefined;
  selectedDates: string[];
  isLoading: boolean;
  error: string | null;
  fetchData: () => void;
  setSelectedDates: (dates: string[]) => void;
}
export const useEmissionOverviewStore = create<EmissionOverviewStore>((set, get) => ({
  data: undefined,
  selectedDates: [],
  isLoading: false,
  error: null,
  fetchData: async () => {
    set({ isLoading: true });
    try {
      const response = await Requests.S2.getChartData();
      set({ data: response, isLoading: false });
    } catch (error) {
      set({ error: error as string, isLoading: false });
    } finally {
      set({ isLoading: false });
    }
  },
  setSelectedDates: (dates: string[]) => set({ selectedDates: dates }),
}));
