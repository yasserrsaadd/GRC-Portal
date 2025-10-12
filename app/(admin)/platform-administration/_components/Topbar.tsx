'use client';

import { useSuperAdminStore } from '@/lib/stores/superAdminStore';
import { motion } from 'framer-motion';

export default function Topbar({ title }: { title: string }) {
    const { toggleSidebar } = useSuperAdminStore();
    return (
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b">
            <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-14">
                <div className="flex items-center gap-3">
                    <button
                        className="md:inline-flex lg:hidden p-2 rounded hover:bg-gray-100"
                        onClick={toggleSidebar}
                        aria-label="Toggle sidebar"
                    >
                        <motion.span whileTap={{ scale: 0.95 }}>☰</motion.span>
                    </button>
                    <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
                </div>
                <div className="flex items-center gap-3">
                    <input
                        className="hidden sm:block border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                        placeholder="Search…"
                    />
                    <div className="w-8 h-8 rounded-full bg-primary/10 grid place-items-center text-primary">U</div>
                </div>
            </div>
        </header>
    );
}
