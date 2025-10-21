// src/lib/store/auth.ts
'use client';

import Requests from '@/lib/api'; // your API singleton with login(), setTokens(), clearTokens()
import { CurrentUser } from '@/lib/types/user.types';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface AuthState {
    accessToken: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
    user: CurrentUser | null;
    // eslint-disable-next-line no-unused-vars
    login: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
    logout: () => void;
    clearError: () => void;
    initializeFromStorage: () => Promise<void>;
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
        (set, get) => ({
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

                    // Call your backend for login
                    const res = await Requests.Auth.login({ email, password });
                    console.log(res);
                    
                    // Check if login failed
                    if (!res.success || !res.data?.access_token) {
                        const errorMessage = (res as any).error?.message || (res as any).error || 'Invalid credentials. Please check your email and password.';
                        set({
                            isLoading: false,
                            error: errorMessage,
                            isAuthenticated: false 
                        });
                        return;
                    }

                    // Save tokens in API client for subsequent requests
                    Requests.Auth.setTokens(
                        { accessToken: res.data.access_token, refreshToken: res.data.refresh_token },
                        rememberMe
                    );
                    const user = await Requests.Auth.getUser();
                    console.log(user);
                    
                    // Check if getting user failed
                    if (!user.success || !user.data?.user) {
                        set({
                            isLoading: false,
                            error: 'Failed to retrieve user information. Please try again.',
                            isAuthenticated: false,
                        });
                        return;
                    }
                    
                    set({
                        user: user.data.user,
                        accessToken: res.data.access_token,
                        isAuthenticated: true,
                        isLoading: false,
                        error: null,
                    });
                } catch (e: any) {
                    console.error('Login error:', e);
                    set({
                        isLoading: false,
                        error: e?.message || 'Login failed. Please try again.',
                        isAuthenticated: false,
                    });
                }
            },


            logout: () => {
                Requests.Auth.clearTokens();
                if (typeof window !== 'undefined') {
                    localStorage.removeItem('auth:remember');
                }
                set({
                    user: null,
                    accessToken: null,
                    isAuthenticated: false,
                    error: null,
                });
                console.log('logout');
            },

            clearError: () => set({ error: null }),

            initializeFromStorage: async () => {
                try {
                    const state = get();
                    // If we have stored user and access token but not authenticated, try to validate
                    if (state.accessToken && state.user && !state.isAuthenticated) {
                        set({ isLoading: true });

                        // Try to get current user to validate token
                        const userResponse = await Requests.Auth.getUser();
                        if (userResponse.success && userResponse.data?.user) {
                            set({
                                user: userResponse.data.user,
                                isAuthenticated: true,
                                isLoading: false,
                            });
                        } else {
                            // Token is invalid, clear everything
                            set({
                                user: null,
                                accessToken: null,
                                isAuthenticated: false,
                                isLoading: false,
                            });
                            Requests.Auth.clearTokens();
                            if (typeof window !== 'undefined') {
                                localStorage.removeItem('auth:remember');
                            }
                        }
                    } else if (state.accessToken && state.user && state.isAuthenticated) {
                        // Already authenticated, no need to validate
                        set({ isLoading: false });
                    } else {
                        // No stored auth data
                        set({ isLoading: false });
                    }
                } catch (error) {
                    console.error('Auth initialization error:', error);
                    // Token validation failed, clear everything
                    set({
                        user: null,
                        accessToken: null,
                        isAuthenticated: false,
                        isLoading: false,
                    });
                    Requests.Auth.clearTokens();
                    if (typeof window !== 'undefined') {
                        localStorage.removeItem('auth:remember');
                    }
                }
            },
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => dynamicStorage),
            // Only persist what's safe/needed. Avoid persisting transient errors/loading flags.
            partialize: (s) => ({
                user: s.user,
                accessToken: s.accessToken,
                isAuthenticated: s.isAuthenticated,
            }),
            // Add hydration to restore tokens on page load
            onRehydrateStorage: () => (state) => {
                console.log('Rehydrated auth store from storage');
                console.log(state?.accessToken);
                if (state?.accessToken && state?.user && state?.isAuthenticated) {
                    // Restore tokens to cookies when rehydrating
                    const rememberMe = typeof window !== 'undefined' && localStorage.getItem('auth:remember') === '1';
                    // Only restore access token if we have it, refresh token will be handled by API calls
                    Requests.Auth.setTokens({ accessToken: state.accessToken, refreshToken: '' }, rememberMe);
                }
            },
        }
    )
);
