'use client';

import React from 'react';
import { useAlert } from '@/context/alert-context';
import type { Alert } from '@/lib/types/alert.types';

// Simple icon placeholders (swap with your DS)
const Icon = ({ type }: { type: Alert['type'] }) => {
    const style = { width: 18, height: 18, marginTop: 2 };
    const colorVar =
        type === 'success' ? 'var(--success)'
        : type === 'error' ? 'var(--danger)'
        : type === 'warning' ? 'var(--warning)'
        : 'var(--info)';
    return <span style={{ ...style, color: colorVar }}>{type === 'warning' ? '!' : type === 'error' ? '⨯' : type === 'success' ? '✔' : 'i'}</span>;
};

// Observe height changes via ResizeObserver and report to parent [[5]]
function useReportHeight(onHeight?: (h: number) => void) {
    const ref = React.useRef<HTMLDivElement | null>(null);

    React.useLayoutEffect(() => {
        const el = ref.current;
        if (!el || !onHeight) return;

        // Initial synchronous measure before paint to avoid first-frame jump
        onHeight(el.offsetHeight);

        const ro = new ResizeObserver(entries => {
            for (const entry of entries) {
                onHeight(entry.contentRect.height);
            }
        });
        ro.observe(el);

        return () => ro.disconnect();
    }, [onHeight]);

    return ref;
}

export const AlertItem: React.FC<{
    alert: Alert;
    anchor: 'top' | 'bottom';
    offsetY: number;
    zIndex: number;
    transitionsOn: boolean;
    onHeight?: (h: number) => void;
}> = ({ alert, anchor, offsetY, zIndex, transitionsOn, onHeight }) => {
    const { removeAlert } = useAlert();

    const bg =
        alert.type === 'success' ? 'color-mix(in oklch, var(--success) 20%, transparent)' :
        alert.type === 'error' ? 'color-mix(in oklch, var(--danger) 20%, transparent)' :
        alert.type === 'warning' ? 'color-mix(in oklch, var(--warning) 20%, transparent)' :
        'color-mix(in oklch, var(--info) 20%, transparent)';

    const border =
        alert.type === 'success' ? 'var(--success)' :
        alert.type === 'error' ? 'var(--danger)' :
        alert.type === 'warning' ? 'var(--warning)' :
        'var(--info)';

    const color =
        alert.type === 'success' ? 'var(--success)' :
        alert.type === 'error' ? 'var(--danger)' :
        alert.type === 'warning' ? 'var(--warning)' :
        'var(--info)';

    const contentRef = useReportHeight(onHeight);

    // Only enable transitions after initial mount to avoid expand-then-restack on first frame
    const transition = transitionsOn
        ? 'transform 300ms cubic-bezier(0.4,0,0.2,1), opacity 300ms ease'
        : 'none';

    return (
        <div
            ref={contentRef}
            // Absolutely position against top or bottom anchor; vertical position via translateY
            style={{
                position: 'absolute',
                left: 0,
                right: 0,
                ...(anchor === 'top' ? { top: 0 } : { bottom: 0 }),
                transform: `translateY(${offsetY}px) translateX(${alert.isVisible ? 0 : 24}px)`,
                opacity: alert.isVisible ? 1 : 0,
                transition,
                willChange: 'transform, opacity',
                zIndex,
                pointerEvents: 'auto', // allow interactions within the stack
            }}
            role="status"
            aria-live="polite"
        >
            <div
                style={{
                    width: '100%',
                    maxWidth: 'min(90vw, 384px)',
                    background: bg,
                    border: `1px solid ${border}`,
                    color,
                    borderRadius: 12,
                    boxShadow: '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)',
                    padding: 16,
                    userSelect: 'none',
                    backdropFilter: 'saturate(180%) blur(2px)',
                }}
            >
                <div style={{ display: 'flex', gap: 12 }}>
                    <div style={{ flexShrink: 0 }}>
                        <Icon type={alert.type} />
                    </div>

                    <div style={{ flex: 1 }}>
                        {alert.title && <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{alert.title}</div>}
                        {alert.description && <div style={{ fontSize: 14, opacity: 0.9 }}>{alert.description}</div>}
                        {alert.action && <div style={{ marginTop: 12 }}>{alert.action}</div>}
                    </div>

                    <button
                        onClick={() => removeAlert(alert.id)}
                        aria-label="Close alert"
                        style={{
                            background: 'transparent',
                            border: 0,
                            padding: 4,
                            borderRadius: 6,
                            cursor: 'pointer',
                            color,
                            opacity: 0.8,
                        }}
                        onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                        onMouseLeave={e => (e.currentTarget.style.opacity = '0.8')}
                    >
                        ×
                    </button>
                </div>
            </div>
        </div>
    );
};