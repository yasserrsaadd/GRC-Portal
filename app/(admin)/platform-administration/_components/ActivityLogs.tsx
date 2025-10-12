
'use client';

import { motion } from 'framer-motion';
import { variants } from '@/lib/ui/animation';

export default function ActivityLogs() {
    return (
        <motion.div variants={variants.cardEnter} initial="hidden" animate="visible" className="bg-white border rounded-md p-4">
            <div className="font-semibold mb-2">Activity Logs</div>
            <div className="text-sm text-gray-600">Implement filters, pagination, and live updates here.</div>
        </motion.div>
    );
}
