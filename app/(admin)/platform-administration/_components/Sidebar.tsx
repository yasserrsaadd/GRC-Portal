'use client';

import { useSuperAdminStore } from '@/lib/stores/superAdminStore';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const nav = [
    { href: '/platform-administration', label: 'Platform Administration' },
    { href: '/reports', label: 'Reports' },
    { href: '/settings', label: 'Settings' },
];

export default function Sidebar() {
    const pathname = usePathname();
    const { sidebarOpen, setSidebarOpen } = useSuperAdminStore();

    // Close overlay on route change (md screens)
    useEffect(() => {
        setSidebarOpen(false);
    }, [pathname, setSidebarOpen]);

    // Fixed on lg+; overlay on md; hidden on sm
    return (
        <>
            {/* Fixed sidebar (lg+) */}
            <aside className="hidden lg:flex w-60 shrink-0 bg-bg-1 border-r border-border">
                <div className="flex flex-col p-4 gap-2 w-full">
                    <div className="text-primary font-bold text-lg px-2">SustainGrc</div>
                    <nav className="mt-4 flex flex-col">
                        {nav.map((n) => {
                            const active = pathname === n.href || (n.href !== '/' && pathname?.startsWith(n.href));
                            return (
                                <Link
                                    key={n.href}
                                    href={n.href}
                                    className={`px-3 py-2 rounded-md text-sm ${active ? 'bg-primary/10 text-primary' : 'text-text hover:bg-bg-4'}`}
                                >
                                    {n.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </aside>

            {/* Overlay drawer (md only) */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.aside
                        initial={{ x: -260, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -260, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-y-0 left-0 w-60 bg-bg-1 border-r border-border shadow-lg z-40 md:block lg:hidden"
                    >
                        <div className="flex flex-col p-4 gap-2 w-full">
                            <div className="text-primary font-bold text-lg px-2">SustainGrc</div>
                            <nav className="mt-4 flex flex-col">
                                {nav.map((n) => (
                                    <Link
                                        key={n.href}
                                        href={n.href}
                                        className="px-3 py-2 rounded-md text-sm text-text hover:bg-bg-4"
                                    >
                                        {n.label}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Backdrop for overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        className="fixed inset-0 bg-bg-overlay z-30 md:block lg:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSidebarOpen(false)}
                    />
                )}
            </AnimatePresence>
        </>
    );
}
