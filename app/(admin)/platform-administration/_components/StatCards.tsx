'use client';

import { variants } from '@/lib/ui/animation';
import { motion } from 'framer-motion';

type Stat = { label: string; value: string; sub?: string; color?: string };

const stats: Stat[] = [
    { label: 'Companies', value: '42' },
    { label: 'Active Users', value: '2,340' },
    { label: 'Storage Used', value: '1.2 TB', sub: 'of 5 TB', color: 'bg-success' },
];

export default function StatCards() {
    return (
        <motion.div
            variants={variants.list}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
        >
            {stats.map((s) => (
                <motion.div
                    key={s.label}
                    variants={variants.listItem}
                    className="bg-bg-1 rounded-lg border border-border p-4"
                >
                    <div className="text-sm text-text-muted">{s.label}</div>
                    <div className="mt-1 text-2xl font-semibold text-text">{s.value}</div>
                    {s.sub && (
                        <div className="mt-3">
                            <div className="w-full h-2 rounded bg-bg-3 overflow-hidden">
                                <div className={`h-full ${s.color ?? 'bg-primary'}`} style={{ width: '24%' }} />
                            </div>
                            <div className="text-xs text-text-muted mt-1">{s.sub}</div>
                        </div>
                    )}
                </motion.div>
            ))}
        </motion.div>
    );
}
