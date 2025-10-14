'use client';

import Requests from '@/lib/api';
// import { companies as initial } from '@/lib/data/companies';
import { usePopupStore } from '@/lib/stores/popupStore';
import { useSuperAdminStore } from '@/lib/stores/superAdminStore';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

export default function CompanyTable() {
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState<'All' | 'Active' | 'Disabled'>('All');
    const openPopup = usePopupStore((s) => s.openPopup);
    const { companies, getCompanies, loading } = useSuperAdminStore((s) => s);
    const closePopup = usePopupStore((s) => s.closePopup);
    const filteredCompanies = useMemo(() => {
        return companies.filter((c) => {
            const matchesQ = c.name.toLowerCase().includes(query.toLowerCase());
            const matchesS = status === 'All' ? true : c.status === status;
            return matchesQ && matchesS;
        });
    }, [companies, query, status]);

    useEffect(() => {
        getCompanies();
    }, [getCompanies]);
    const confirmEdit = (company: any) => {
        const id: string = openPopup(
            <div className="p-4">
                <h3 className="font-medium text-lg mb-4">Edit {company.name}</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                        <input
                            type="text"
                            defaultValue={company.name}
                            className="w-full px-3 py-2 border rounded"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                        <input
                            type="text"
                            defaultValue={company.country}
                            className="w-full px-3 py-2 border rounded"
                        />
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                        <button
                            className="px-3 py-1.5 text-sm rounded border hover:bg-gray-50"
                            onClick={async () => await closePopup(id)}
                        >
                            Cancel
                        </button>
                        <button
                            className="px-3 py-1.5 text-sm rounded bg-blue-600 text-white hover:bg-blue-700"
                            onClick={async () => {
                                await Requests.Auth.updateCompany(company.id, { name: company.name, country: company.country });
                                await closePopup(id);
                            }}
                        >
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>, {
            size: "full"
        }
        );
        return id;
    };

    const confirmDelete = (companyid: string) => {
        const company = companies.find((c) => c.id === companyid);
        if (!company) return;
        const id: string = openPopup(
            <div className="p-4">
                <h3 className="font-medium text-lg mb-2">Delete {company.name}?</h3>
                <p className="text-gray-600 mb-4">
                    Are you sure you want to delete this company? This action cannot be undone.
                </p>
                <div className="flex justify-end gap-2">
                    <button
                        className="px-3 py-1.5 text-sm rounded border hover:bg-gray-50"
                        onClick={async () => await closePopup(id)}
                    >
                        Cancel
                    </button>
                    <button
                        className="px-3 py-1.5 text-sm rounded bg-red-600 text-white hover:bg-red-700"
                        onClick={() => {
                            // Handle delete logic here
                            closePopup(id);
                        }}
                    >
                        Delete Company
                    </button>
                </div>
            </div>
        );
    };

    const confirmDisable = async (companyid: string) => {
        const company = companies.find((c) => c.id === companyid);
        if (!company) return;
        const id: string = openPopup(
            <div className="p-4">
                <h3 className="font-medium text-lg mb-2">Disable {company.name}?</h3>
                <p className="text-gray-600 mb-4">
                    This action will prevent users from logging in to this company.
                </p>
                <div className="flex justify-end gap-2">
                    <button
                        className="px-3 py-1.5 text-sm rounded border hover:bg-gray-50"
                        onClick={async () => await closePopup(id)}
                    >
                        Cancel
                    </button>
                    <button
                        className="px-3 py-1.5 text-sm rounded bg-red-600 text-white hover:bg-red-700"
                        onClick={async () => {
                            // Handle disable logic here
                            await Requests.Auth.updateCompanyAccess(companyid, company.status === 'active' ? 'inactive' : 'active');
                            closePopup(id);
                            await getCompanies();
                        }}
                    >
                        Disable Company
                    </button>
                </div>
            </div>, {
            size: "lg"
        }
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
                        <option>active</option>
                        <option>inactive</option>
                    </select>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-50 text-gray-600">
                        <tr>
                            <th className="text-left px-4 py-2">Company</th>
                            <th className="text-left px-4 py-2">Email</th>
                            <th className="text-left px-4 py-2">Country</th>
                            <th className="text-left px-4 py-2">Status</th>
                            <th className="text-right px-4 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? <div>Loading...</div> : <AnimatePresence initial={false}>
                            {filteredCompanies.map((c) => {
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
                                            <div className="text-gray-800">{c.email}</div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="text-gray-800">{c.country}</div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded text-xs ${c.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                                                {c.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="inline-flex gap-2">
                                                <motion.button
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className="px-2 py-1 rounded border text-blue-600 hover:bg-blue-50"
                                                    onClick={() => confirmEdit(c)}
                                                    title="Edit"
                                                >
                                                    Edit
                                                </motion.button>
                                                <motion.button
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className="px-2 py-1 rounded border text-red-600 hover:bg-red-50"
                                                    onClick={() => confirmDelete(c.id)}
                                                    title="Delete"
                                                >
                                                    Delete
                                                </motion.button>
                                                <motion.button
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className={`px-2 py-1 rounded border ${c.status === 'active' ? 'text-red-600 hover:bg-red-50' : 'text-green-600 hover:bg-green-50'}`}
                                                    onClick={() => confirmDisable(c.id)}
                                                    title="Disable"
                                                >
                                                    {c.status === 'active' ? 'Disable' : 'Enable'}
                                                </motion.button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                );
                            })}
                        </AnimatePresence>
                        }
                    </tbody>
                </table>
            </div>

            {filteredCompanies.length === 0 && (
                <div className="p-6 text-center text-gray-500">No companies match your filters.</div>
            )}
        </div>
    );
}
