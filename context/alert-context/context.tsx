'use client';

import React, { createContext, useContext, useReducer, useCallback, useRef } from 'react';
import {
    Alert,
    AlertInput,
    AlertContextType,
    AlertProviderProps,
    AlertType,
    AlertPosition,
} from '@/lib/types/alert';

const generateId = (): string =>
    Math.random().toString(36).slice(2) + '-' + Date.now().toString(36);

// Actions
type AlertAction =
    | { type: 'ADD'; payload: Alert }
    | { type: 'REMOVE'; payload: string }
    | { type: 'UPDATE'; payload: { id: string; updates: Partial<Alert> } }
    | { type: 'CLEAR'; payload?: AlertType }
    | { type: 'SET_VIS'; payload: { id: string; isVisible: boolean } };

interface AlertState {
    alerts: Alert[];
    maxAlerts: number;
    defaultDuration?: number | null;
    position: AlertPosition;
}

const reducer = (state: AlertState, action: AlertAction): AlertState => {
    switch (action.type) {
        case 'ADD': {
            const alerts = [action.payload, ...state.alerts].slice(0, state.maxAlerts);
            return { ...state, alerts };
        }
        case 'REMOVE':
            return { ...state, alerts: state.alerts.filter(a => a.id !== action.payload) };
        case 'UPDATE':
            return {
                ...state,
                alerts: state.alerts.map(a => (a.id === action.payload.id ? { ...a, ...action.payload.updates } : a)),
            };
        case 'CLEAR':
            return {
                ...state,
                alerts: action.payload ? state.alerts.filter(a => a.type !== action.payload) : [],
            };
        case 'SET_VIS':
            return {
                ...state,
                alerts: state.alerts.map(a => (a.id === action.payload.id ? { ...a, isVisible: action.payload.isVisible } : a)),
            };
        default:
            return state;
    }
};

const AlertContext = createContext<AlertContextType | null>(null);

export const AlertProvider: React.FC<AlertProviderProps> = ({
    children,
    maxAlerts = 5,
    defaultDuration, // undefined => persist by default when callers omit duration
    position = 'top-right',
}) => {
    const [state, dispatch] = useReducer(reducer, {
        alerts: [],
        maxAlerts,
        defaultDuration,
        position,
    });

    // Track timers so we can clear them on manual dismiss/update
    const timersRef = useRef<Map<string, number | NodeJS.Timeout>>(new Map());

    const scheduleAutoDismiss = (id: string, ms: number) => {
        // Clear any existing timer for this id
        const existing = timersRef.current.get(id);
        if (existing) clearTimeout(existing as NodeJS.Timeout);

        const t = setTimeout(() => {
            // trigger fade-out then remove
            dispatch({ type: 'SET_VIS', payload: { id, isVisible: false } });
            setTimeout(() => dispatch({ type: 'REMOVE', payload: id }), 300);
            timersRef.current.delete(id);
        }, ms);

        timersRef.current.set(id, t);
    };

    const addAlert = useCallback(
        (input: AlertInput): string => {
            const id = generateId();

            // Persist by default if duration is omitted and no provider defaultDuration is set.
            const resolvedDuration =
                input.duration === undefined ? (state.defaultDuration ?? null) : input.duration;

            const alert: Alert = {
                id,
                type: input.type,
                title: input.title,
                description: input.description,
                action: input.action,
                duration: resolvedDuration ?? null,
                createdAt: new Date(),
                isVisible: true,
            };

            dispatch({ type: 'ADD', payload: alert });

            if (alert.duration !== null && alert.duration > 0) {
                scheduleAutoDismiss(id, alert.duration);
            }

            return id;
        },
        [state.defaultDuration]
    );

    const removeAlert = useCallback((id: string) => {
        // Clear any auto-dismiss timer
        const t = timersRef.current.get(id);
        if (t) {
            clearTimeout(t as NodeJS.Timeout);
            timersRef.current.delete(id);
        }
        // fade out then remove
        dispatch({ type: 'SET_VIS', payload: { id, isVisible: false } });
        setTimeout(() => dispatch({ type: 'REMOVE', payload: id }), 300);
    }, []);

    const updateAlert = useCallback(
        (id: string, updates: Partial<Alert>): boolean => {
            const exists = state.alerts.some(a => a.id === id);
            if (!exists) return false;

            dispatch({ type: 'UPDATE', payload: { id, updates } });

            // If duration changed, reschedule or clear auto-dismiss
            if ('duration' in updates) {
                const t = timersRef.current.get(id);
                if (t) {
                    clearTimeout(t as NodeJS.Timeout);
                    timersRef.current.delete(id);
                }
                if (updates.duration !== null && updates.duration !== undefined && updates.duration > 0) {
                    scheduleAutoDismiss(id, updates.duration);
                }
            }
            return true;
        },
        [state.alerts]
    );

    const clearAlerts = useCallback((type?: AlertType) => {
        // Clear all timers
        for (const [id, t] of timersRef.current.entries()) {
            clearTimeout(t as NodeJS.Timeout);
            timersRef.current.delete(id);
        }
        dispatch({ type: 'CLEAR', payload: type });
    }, []);

    const getAlert = useCallback(
        (id: string) => state.alerts.find(a => a.id === id),
        [state.alerts]
    );

    const value: AlertContextType = {
        alerts: state.alerts,
        addAlert,
        removeAlert,
        updateAlert,
        clearAlerts,
        getAlert,
        maxAlerts: state.maxAlerts,
        defaultDuration: state.defaultDuration,
        position: state.position,
    };

    return <AlertContext.Provider value={ value }> { children } </AlertContext.Provider>;
};

export const useAlert = (): AlertContextType => {
    const ctx = useContext(AlertContext);
    if (!ctx) throw new Error('useAlert must be used within an AlertProvider');
    return ctx;
};

export const useAlertActions = () => {
    const { addAlert, removeAlert, updateAlert, clearAlerts } = useAlert();
    return { addAlert, removeAlert, updateAlert, clearAlerts };
};
