'use client';

import { variants } from '@/lib/ui/animation';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import ActivityLogs from './ActivityLogs';
import CompanyTable from './CompanyTable';
import ResourceManagement from './ResourceManagement';

type Tab = { key: string; label: string };
const tabs: Tab[] = [
    { key: 'management', label: 'Management Company' },
    { key: 'logs', label: 'Activity Logs' },
    { key: 'resources', label: 'Resource Management' },
];

export default function Tabs() {
    const [active, setActive] = useState('management');

    return (
        <div className="mt-6">
            <div className="flex gap-2 border-b border-border">
                {tabs.map((t) => {
                    const isActive = t.key === active;
                    return (
                        <button
                            key={t.key}
                            className={`px-3 py-2 text-sm rounded-t-md ${isActive ? 'border-x border-t border-border text-primary' : 'text-text-muted hover:text-text'
                                }`}
                            onClick={() => {
                                setActive(t.key);
                            }}
                        >
                            <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                {t.label}
                            </motion.span>
                        </button>
                    );
                })}
            </div>

            <AnimatePresence mode="popLayout" >
                <motion.div
                    key={active}
                    variants={variants.cardEnter}
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{scale: 1, opacity: 1}}
                    exit={{ opacity: 0}}
                    className="bg-bg-1 border border-border rounded-b-md p-4"
                >
                    <div className="">
                {active === 'management' && <CompanyTable />}
                {active === 'logs' && <ActivityLogs />}
                {active === 'resources' && <ResourceManagement />}
            </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
