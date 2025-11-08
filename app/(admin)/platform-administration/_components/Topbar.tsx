'use client';

import { motion } from 'framer-motion';
import { useSuperAdminStore } from '@/lib/stores/superAdminStore';

export default function Topbar({ title }: { title: string }) {
    const { toggleSidebar } = useSuperAdminStore();
    return (
        <header className="sticky top-0 z-20 backdrop-blur border-b border-border bg-bg-1/80">
            <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-14">
                <div className="flex items-center gap-3">
                    <button
                        className="md:inline-flex lg:hidden p-2 rounded hover:bg-bg-4"
                        onClick={toggleSidebar}
                        aria-label="Toggle sidebar"
                    >
                        <motion.span whileTap={{ scale: 0.95 }}>☰</motion.span>
                    </button>
                    <h1 className="text-lg font-semibold text-text">{title}</h1>
                </div>

            </div>
        </header>
    );
}
