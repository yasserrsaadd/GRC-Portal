'use client';

// import { companies as initial } from '@/lib/data/companies';
import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
// If you integrated the Popup system earlier:
import Popup from '@/components/popup/Popup';
import { usePopupStore } from '@/lib/stores/popupStore';

export default function CompanyTable() {
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState<'All' | 'Active' | 'Disabled'>('All');
    const openPopup = usePopupStore((s) => s.openPopup);
    const initial: any[] = [];
    const data = useMemo(() => {
        return initial.filter((c) => {
            const matchesQ = c.name.toLowerCase().includes(query.toLowerCase());
            const matchesS = status === 'All' ? true : c.status === status;
            return matchesQ && matchesS;
        });
    }, [query, status]);

    const confirmDisable = (id: string) => {
        const company = initial.find((c) => c.id === id);
        if (!company) return;
        openPopup(
            <>
                <Popup.Header>Disable {company.name}?</Popup.Header>
                <Popup.Body>This action will prevent users from logging in to this company.</Popup.Body>
                <Popup.Footer>
                    <Popup.RejectButton>Cancel</Popup.RejectButton>
                    <Popup.AcceptButton variant="danger" onClick={() => {/* call API then close via store */ }}>
                        Disable
                    </Popup.AcceptButton>
                </Popup.Footer>
            </>,
            { type: 'confirmation', size: 'sm' }
        );
    };

    return (
        <div className="bg-white border rounded-md">
            <div className="p-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                <div className="text-base font-semibold">Companies</div>
                <div className="flex gap-2">
                    <input
                        className="border rounded-md px-3 py-1.5 text-sm w-56"
                        placeholder="Search companies"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <select
                        className="border rounded-md px-3 py-1.5 text-sm"
                        value={status}
                        onChange={(e) => setStatus(e.target.value as any)}
                    >
                        <option>All</option>
                        <option>Active</option>
                        <option>Disabled</option>
                    </select>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-50 text-gray-600">
                        <tr>
                            <th className="text-left px-4 py-2">Company</th>
                            <th className="text-left px-4 py-2">Users</th>
                            <th className="text-left px-4 py-2">Storage</th>
                            <th className="text-left px-4 py-2">Status</th>
                            <th className="text-right px-4 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <AnimatePresence initial={false}>
                            {data.map((c) => {
                                const usersPct = Math.min(100, Math.round((c.users / c.maxUsers) * 100));
                                const storagePct = Math.min(100, Math.round((c.storageGb / c.storageLimitGb) * 100));
                                return (
                                    <motion.tr
                                        key={c.id}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        transition={{ duration: 0.15 }}
                                        className="border-t"
                                    >
                                        <td className="px-4 py-3 font-medium text-gray-900">{c.name}</td>
                                        <td className="px-4 py-3">
                                            <div className="text-gray-800">{c.users} / {c.maxUsers}</div>
                                            <div className="w-40 h-1.5 bg-gray-100 rounded">
                                                <div className="h-full bg-primary rounded" style={{ width: `${usersPct}%` }} />
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="text-gray-800">{c.storageGb} GB / {c.storageLimitGb} GB</div>
                                            <div className="w-40 h-1.5 bg-gray-100 rounded">
                                                <div className={`h-full ${storagePct > 80 ? 'bg-red-500' : 'bg-emerald-500'} rounded`} style={{ width: `${storagePct}%` }} />
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded text-xs ${c.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                                                {c.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="inline-flex gap-2">
                                                <button className="px-2 py-1 rounded border hover:bg-gray-50" title="Edit">Edit</button>
                                                <button className="px-2 py-1 rounded border hover:bg-gray-50" title="Delete">Delete</button>
                                                <motion.button
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className="px-2 py-1 rounded border text-red-600 hover:bg-red-50"
                                                    onClick={() => confirmDisable(c.id)}
                                                    title="Disable"
                                                >
                                                    Disable
                                                </motion.button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                );
                            })}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>

            {data.length === 0 && (
                <div className="p-6 text-center text-gray-500">No companies match your filters.</div>
            )}
        </div>
    );
}
