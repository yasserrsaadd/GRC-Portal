'use client';

import { variants } from '@/lib/ui/animation';
import { motion } from 'framer-motion';

export default function ResourceManagement() {
    return (
        <motion.div variants={variants.cardEnter} initial="hidden" animate="visible" className="bg-bg-1 border border-border rounded-md p-4">
            <div className="font-semibold mb-2 text-text">Resource Management</div>
            <div className="text-sm text-text-muted">Allocate storage, set thresholds, and monitor usage.</div>
        </motion.div>
    );
}
