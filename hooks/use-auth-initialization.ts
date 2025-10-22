'use client';

import { useAuthStore } from '@/lib/stores/authStore';
import { useEffect, useState } from 'react';

export function useAuthInitialization() {
    const [isInitialized, setIsInitialized] = useState(false);
    const { initializeFromStorage, isAuthenticated, user } = useAuthStore();

    useEffect(() => {
        const initialize = async () => {
            try {
                await initializeFromStorage();
            } catch (error) {
                console.error('Failed to initialize auth:', error);
            } finally {
                setIsInitialized(true);
            }
        };

        initialize();
    }, [initializeFromStorage]);

    return {
        isInitialized,
        isAuthenticated,
        user,
    };
}