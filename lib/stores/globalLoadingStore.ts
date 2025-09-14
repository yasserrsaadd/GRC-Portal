'use client';

import { create } from 'zustand';

interface LoadingState {
    isLoading: boolean;
    loadingMessage: string | null;
    loadingTasks: Set<string>; // Track multiple loading tasks
    
    // Actions
    setLoading: (loading: boolean, message?: string) => void;
    startTask: (taskId: string, message?: string) => void;
    endTask: (taskId: string) => void;
    clearAllTasks: () => void;
    updateMessage: (message: string) => void;
}

export const useGlobalLoadingStore = create<LoadingState>((set, get) => ({
    isLoading: false,
    loadingMessage: null,
    loadingTasks: new Set(),

    // Simple loading control (for backward compatibility)
    setLoading: (loading: boolean, message?: string) => {
        set({
            isLoading: loading,
            loadingMessage: loading ? (message || 'Loading...') : null,
        });
    },

    // Advanced task-based loading (recommended)
    startTask: (taskId: string, message?: string) => {
        const state = get();
        const newTasks = new Set(state.loadingTasks);
        newTasks.add(taskId);
        
        set({
            loadingTasks: newTasks,
            isLoading: true,
            loadingMessage: message || state.loadingMessage || 'Loading...',
        });
    },

    endTask: (taskId: string) => {
        const state = get();
        const newTasks = new Set(state.loadingTasks);
        newTasks.delete(taskId);
        
        set({
            loadingTasks: newTasks,
            isLoading: newTasks.size > 0,
            loadingMessage: newTasks.size > 0 ? state.loadingMessage : null,
        });
    },

    clearAllTasks: () => {
        set({
            loadingTasks: new Set(),
            isLoading: false,
            loadingMessage: null,
        });
    },

    updateMessage: (message: string) => {
        set({ loadingMessage: message });
    },
}));