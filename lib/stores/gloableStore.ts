'use client';
import { create } from 'zustand';

interface GlobalStore {
    isAuthenticated: boolean;
    setIsAuthenticated: (isAuthenticated: boolean) => void;
}

export const useGlobalStore = create<GlobalStore>((set) => ({
    isAuthenticated: false,
    setIsAuthenticated: (isAuthenticated: boolean) => set({ isAuthenticated }),
    logOut: () => {
        set({ isAuthenticated: false });
    },
}));
