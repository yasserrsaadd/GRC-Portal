
'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { variants } from '@/lib/ui/animation';
import Topbar from './Topbar';

export default function AdminShell({ children, title }: { children: ReactNode; title: string }) {
    return (
        <div className="min-h-screen flex">
            {/* <Sidebar /> */}
            <div className="flex-1 flex flex-col">
                <Topbar title={title} />
                <main className="px-4 sm:px-6 lg:px-8 py-6">
                    <motion.div
                        variants={variants.fadeInUp}
                        initial="hidden"
                        animate="visible"
                        className="max-w-[1400px] mx-auto"
                    >
                        {children}
                    </motion.div>
                </main>
            </div>
        </div>
    );
}
