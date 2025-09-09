// src/lib/store/auth.ts
'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Auth } from '@/lib/api'; // your API singleton with login(), setTokens(), clearTokens()

type User = { id: string; email: string; name?: string } | null;

interface AuthState {
    user: User;
    accessToken: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
    login: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
    logout: () => void;
    clearError: () => void;
}

/**
 * Dynamic storage: if "auth:remember" is '1', use localStorage; otherwise sessionStorage.
 * This lets "Remember me" persist across browser restarts while default sessions clear on close.
 */
const dynamicStorage = {
    getItem: (name: string) => {
        const remember = typeof window !== 'undefined' && localStorage.getItem('auth:remember') === '1';
        const storage = remember ? localStorage : sessionStorage;
        return storage.getItem(name);
    },
    setItem: (name: string, value: string) => {
        const remember = typeof window !== 'undefined' && localStorage.getItem('auth:remember') === '1';
        const storage = remember ? localStorage : sessionStorage;
        return storage.setItem(name, value);
    },
    removeItem: (name: string) => {
        if (typeof window === 'undefined') return;
        localStorage.removeItem(name);
        sessionStorage.removeItem(name);
    },
};

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            accessToken: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,

            login: async (email, password, rememberMe = false) => {
                set({ isLoading: true, error: null });
                try {
                    // Let the dynamic storage know the new mode
                    if (typeof window !== 'undefined') {
                        localStorage.setItem('auth:remember', rememberMe ? '1' : '0');
                    }

                    // Call your backend
                    const res = await Auth.login({ email, password });
                    console.log(res);
                    if (!res.success || !res.data?.access_token) {
                        throw new Error((res as any)?.error?.message || 'Invalid credentials');
                    }

                    // Save tokens in API client for subsequent requests
                    Auth.setTokens(
                        { accessToken: res.data.access_token, refreshToken: res.data.refresh_token },
                        rememberMe
                    );

                    // Optionally fetch user profile here if needed
                    // const me = await getApi().get('/me');

                    set({
                        accessToken: res.data.accessToken,
                        user: { id: 'me', email }, // Replace with real user from /me if available
                        isAuthenticated: true,
                        isLoading: false,
                        error: null,
                    });
                } catch (e: any) {
                    console.error(e);
                    set({
                        isLoading: false,
                        error: e?.message || 'Login failed. Please try again.',
                    });
                }
            },

            logout: () => {
                Auth.clearTokens();
                if (typeof window !== 'undefined') {
                    localStorage.removeItem('auth:remember');
                }
                set({
                    user: null,
                    accessToken: null,
                    isAuthenticated: false,
                    error: null,
                });
            },

            clearError: () => set({ error: null }),
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => dynamicStorage),
            // Only persist what’s safe/needed. Avoid persisting transient errors/loading flags.
            partialize: (s) => ({
                user: s.user,
                accessToken: s.accessToken,
                isAuthenticated: s.isAuthenticated,
            }),
        }
    )
);
