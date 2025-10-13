'use client';

import { type FC, type MouseEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAlert } from '@/context/alert-context';
import { AlertItem } from './alert-item';

const TAIL_PX = 6;         // collapsed stack shows 6px tail per item
const EXPANDED_GAP = 8;    // gap between alerts when expanded
const MAX_WIDTH = 384;

type Anchor = 'top' | 'bottom';

function useStableHover(delayMs = 90) {
    const [hovered, setHovered] = useState(false);
    const leaveTimer = useRef<number | null>(null);

    const onEnter = useCallback(() => {
        if (leaveTimer.current) {
            window.clearTimeout(leaveTimer.current);
            leaveTimer.current = null;
        }
        setHovered(true);
    }, []);

    const onLeave = useCallback(() => {
        if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
        leaveTimer.current = window.setTimeout(() => {
            setHovered(false);
            leaveTimer.current = null;
        }, delayMs);
    }, [delayMs]);

    useEffect(() => {
        return () => {
            if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
        };
    }, []);

    return { hovered, onEnter, onLeave };
}

export const AlertContainer: FC = () => {
    const { alerts, position } = useAlert();

    const anchor: Anchor = position.startsWith('top') ? 'top' : 'bottom';
    const posStyle =
        position === 'top-left' ? { top: 16, left: 16 } :
            position === 'top-right' ? { top: 16, right: 16 } :
                position === 'top-center' ? { top: 16, left: '50%', transform: 'translateX(-50%)' as const } :
                    position === 'bottom-left' ? { bottom: 16, left: 16 } :
                        position === 'bottom-right' ? { bottom: 16, right: 16 } :
                            { bottom: 16, left: '50%', transform: 'translateX(-50%)' as const };

    // Height measurement store
    const heightsRef = useRef(new Map<string, number>());
    const setItemHeight = useCallback((id: string, h: number) => {
        const prev = heightsRef.current.get(id) ?? 0;
        if (Math.abs(prev - h) > 0.5) {
            heightsRef.current.set(id, h);
        }
    }, []);

    const { hovered, onEnter, onLeave } = useStableHover(90);

    // Enable transitions only after mount to avoid first-frame jumps
    const [transitionsOn, setTransitionsOn] = useState(false);
    useEffect(() => {
        const t = window.setTimeout(() => setTransitionsOn(true), 30);
        return () => window.clearTimeout(t);
    }, []);

    // Build offsets (collapsed tails or expanded real heights)
    const offsets = useMemo(() => {
        const dir = anchor === 'top' ? 1 : -1;
        const offs: number[] = new Array(alerts.length).fill(0);

        if (!hovered) {
            for (let i = 0; i < alerts.length; i++) offs[i] = dir * i * TAIL_PX;
            return offs;
        }

        let acc = 0;
        for (let i = 0; i < alerts.length; i++) {
            offs[i] = dir * acc;
            const id = alerts[i].id;
            const h = heightsRef.current.get(id) || 0;
            acc += h + (i < alerts.length - 1 ? EXPANDED_GAP : 0);
        }
        return offs;
    }, [alerts, anchor, hovered]);

    // Related-target guarded handlers on the wrapper (prevents false leave when moving to children) [[25]] [[26]]
    const groupRef = useRef<HTMLDivElement>(null);
    const handleMouseEnter = useCallback(
        (e: MouseEvent<HTMLDivElement>) => {
            // Only set hover if entering from outside, not from a child
            if (!groupRef.current?.contains(e.relatedTarget as Node | null)) onEnter();
        },
        [onEnter]
    );
    const handleMouseLeave = useCallback(
        (e: MouseEvent<HTMLDivElement>) => {
            // Only unset hover if leaving to outside, not to a child [[25]] [[26]]
            if (groupRef.current?.contains(e.relatedTarget as Node | null)) return;
            onLeave();
        },
        [onLeave]
    );

    if (!alerts.length) return null;

    return (
        <div
            className="fixed z-[1000]"
            style={{
                ...posStyle,
                width: MAX_WIDTH,
                // Let clicks pass through except on the interactive wrapper below
                pointerEvents: 'none',
                overflow: 'visible',
            }}
        >
            {/* Interactive wrapper: contains the stack so moving into children doesn't count as leave */}
            <div
                ref={groupRef}
                onMouseEnter={handleMouseEnter}  // non-bubbling, perfect for parent hover [[10]]
                onMouseLeave={handleMouseLeave}  // non-bubbling, avoids child flicker [[10]] [[12]]
                aria-label="Notifications"
                aria-expanded={hovered}
                style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    ...(anchor === 'top' ? { top: 0 } : { bottom: 0 }),
                    pointerEvents: 'auto',
                    background: 'transpanrent',
                }}
            >
                {/* Visual stack anchored inside the interactive wrapper */}
                <div
                    style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        ...(anchor === 'top' ? { top: 0 } : { bottom: 0 }),
                        pointerEvents: 'none', // items will re-enable inside themselves
                    }}
                >
                    {alerts.map((alert, i) => (
                        <AlertItem
                            key={alert.id}
                            alert={alert}
                            anchor={anchor}
                            offsetY={offsets[i]}
                            zIndex={alerts.length - i}
                            transitionsOn={transitionsOn}
                            onHeight={(h: number) => setItemHeight(alert.id, h)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};