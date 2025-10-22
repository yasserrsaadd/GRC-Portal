
import { create } from "zustand";

type SupplierEventsStore = {
  version: number;
  bump: () => void;
};

export const useSupplierEvents = create<SupplierEventsStore>((set) => ({
  version: 0,
  bump: () => set((s) => ({ version: s.version + 1 })),
}));


export function invalidateSuppliers() {
  useSupplierEvents.getState().bump();
}
