'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CompanyUser, Pagination } from '@/lib/types/user';
import { getAllUsers } from '@/services/usersService';

interface UsersState {
    users: CompanyUser[];
    pagination: Pagination | null;
    isLoading: boolean;
    error: string | null;
    lastFetched: number | null;
    
    // Actions
    fetchUsers: (accessToken: string, forceRefresh?: boolean) => Promise<void>;
    getUserById: (id: number) => CompanyUser | undefined;
    getUsersByOrganization: (organizationId: number) => CompanyUser[];
    clearUsers: () => void;
    clearError: () => void;
}

/**
 * Cache duration: 5 minutes
 */
const CACHE_DURATION = 5 * 60 * 1000;

export const useUsersStore = create<UsersState>()(
    persist(
        (set, get) => ({
            users: [],
            pagination: null,
            isLoading: false,
            error: null,
            lastFetched: null,

            fetchUsers: async (accessToken: string, forceRefresh = false) => {
                const state = get();
                const now = Date.now();
                
                // Check if we need to refresh (cache expired or force refresh)
                if (!forceRefresh && state.lastFetched && (now - state.lastFetched) < CACHE_DURATION && state.users.length > 0) {
                    console.log('Using cached users data');
                    return;
                }

                set({ isLoading: true, error: null });
                
                try {
                    const response = await getAllUsers(accessToken, 1000);
                    
                    set({
                        users: response.users,
                        pagination: response.pagination,
                        isLoading: false,
                        error: null,
                        lastFetched: now,
                    });
                } catch (error: any) {
                    console.error('Failed to fetch users:', error);
                    set({
                        isLoading: false,
                        error: error?.message || 'Failed to fetch users',
                    });
                }
            },

            getUserById: (id: number) => {
                return get().users.find(user => user.id === id);
            },

            getUsersByOrganization: (organizationId: number) => {
                return get().users.filter(user => user.organization_id === organizationId);
            },

            clearUsers: () => {
                set({
                    users: [],
                    pagination: null,
                    error: null,
                    lastFetched: null,
                });
            },

            clearError: () => set({ error: null }),
        }),
        {
            name: 'users-storage',
            storage: createJSONStorage(() => localStorage),
            // Only persist users and pagination, not loading states
            partialize: (state) => ({
                users: state.users,
                pagination: state.pagination,
                lastFetched: state.lastFetched,
            }),
        }
    )
);