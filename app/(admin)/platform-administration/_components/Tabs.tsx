'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { variants } from '@/lib/ui/animation';

type Tab = { key: string; label: string };
const tabs: Tab[] = [
    { key: 'management', label: 'Management Company' },
    { key: 'logs', label: 'Activity Logs' },
    { key: 'resources', label: 'Resource Management' },
];

export default function Tabs({ onChange }: { onChange: (key: string) => void }) {
    const [active, setActive] = useState('management');

    return (
        <div className="mt-6">
            <div className="flex gap-2 border-b">
                {tabs.map((t) => {
                    const isActive = t.key === active;
                    return (
                        <button
                            key={t.key}
                            className={`px-3 py-2 text-sm rounded-t-md ${isActive ? 'bg-white border-x border-t text-primary' : 'text-gray-600 hover:text-gray-900'
                                }`}
                            onClick={() => {
                                setActive(t.key);
                                onChange(t.key);
                            }}
                        >
                            <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                {t.label}
                            </motion.span>
                        </button>
                    );
                })}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={active}
                    variants={variants.cardEnter}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, y: -8 }}
                    className="bg-white border rounded-b-md p-4"
                >
                    {/* Content is rendered by the page using active key */}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
