
'use client';
import { create } from 'zustand';
import Requests from '../api';

interface SuperAdminStore {
    sidebarOpen: boolean;
    loading: boolean;
    companies: any[];
    getCompanies: () => Promise<{ companies: any[] }>;
    setSidebarOpen: (open: boolean) => void;
    toggleSidebar: () => void;
}

export const useSuperAdminStore = create<SuperAdminStore>((set) => ({
    sidebarOpen: false,
    loading: false,
    companies: [],
    getCompanies: async () => {
        set({ loading: true });
        const res = await Requests.Auth.getOrganizationCompanies();
        set({ companies: res.data.organizations });
        console.log(res);
        set({ loading: false });
        return { companies: res.data.organizations };
    },
    setSidebarOpen: (open) => set({ sidebarOpen: open }),
    toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

}));
