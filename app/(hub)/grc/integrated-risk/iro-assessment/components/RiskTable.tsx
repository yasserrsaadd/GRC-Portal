'use client';

import TableActions from '@/components/auditSystem/tableactions/tableactions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAlert } from '@/context/alert-context';
import { getOwners } from '@/lib/utils/IRO-risk-table';
import { Edit, Eye, Trash, X } from 'lucide-react';
import Link from 'next/link';
import { ChangeEvent, memo, useEffect, useState } from 'react';
import { FaCheck } from 'react-icons/fa';
import { FiCheck, FiDownload, FiPlus, FiSearch, FiX } from 'react-icons/fi';
import { PiWarningOctagon } from 'react-icons/pi';
import { getRiskImpactNumber, getRiskLikelihoodNumber } from '../_components/utils/riskFormUtils';
import { useRiskStore } from '../store';
import { ALERT_MESSAGES } from '../_components/constants/riskFormConstants';

/* =========================
   Types
   ========================= */

type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';
type RiskStatus = 'Pending' | 'Open' | 'Closed';

export interface RiskRow {
  id: string;
  event: string;
  likelihood: number; // L
  impact: number; // I
  score: number;
  level: RiskLevel;
  owner: string;
  dueDate: string;
  status: RiskStatus;
}

/* =========================
   Helpers
   ========================= */

const levelClasses: Record<string, string> = {
  low: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
  medium: 'bg-amber-50 text-amber-700 border border-amber-100',
  high: 'bg-sky-50 text-sky-700 border border-sky-100',
  critical: 'bg-rose-50 text-rose-700 border border-rose-100',
};

const statusClasses: Record<string, string> = {
  draft: 'bg-slate-100 text-slate-700 border border-slate-200',
  submitted: 'bg-blue-50 text-blue-700 border border-blue-100',
  'under-review': 'bg-amber-50 text-amber-700 border border-amber-100',
  approved: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
  rejected: 'bg-red-50 text-red-700 border border-red-100',
  archived: 'bg-gray-50 text-gray-700 border border-gray-100',
};

// Helper functions to format enum values for display
const formatRiskLevel = (level: string | undefined): string => {
  if (!level) return 'Medium';
  return level.charAt(0).toUpperCase() + level.slice(1);
};

const formatRiskStatus = (status: string | undefined): string => {
  if (!status) return 'Draft';
  return status
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/* =========================
   Component
   ========================= */

const RiskTable = memo(function RiskTable() {
  const [query, setQuery] = useState<string>('');
  const [debouncedQuery, setDebouncedQuery] = useState<string>('');
  const [trigger, setTrigger] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string>('');
  const {
    loading,
    error,
    page,
    totalPages,
    risks,
    deleteLoading,
    deleteRisk,
    goToPage,
    getAllRisks,
    setPage,
  } = useRiskStore();
  const { addAlert } = useAlert();

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [query]);

  // Fetch data when debounced query changes
  useEffect(() => {
    const fetchData = async () => {
      // Reset to page 1 when searching
      setPage(1);
      const searchParam = debouncedQuery.trim()
        ? `&search=${encodeURIComponent(debouncedQuery.trim())}`
        : '';
      await getAllRisks(`page=1&limit=10${searchParam}`);
    };

    fetchData();
  }, [debouncedQuery]);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  const handleDelete = (id: string) => {
    setSelectedDeleteId(id);
    setTrigger(true);
  };

  const handleConfirmDelete = async () => {
    const searchParam = debouncedQuery.trim()
      ? `&search=${encodeURIComponent(debouncedQuery.trim())}`
      : '';
    await deleteRisk(selectedDeleteId, `page=${page}&limit=10${searchParam}`);
    addAlert(ALERT_MESSAGES.DELETE_SUCCESS);
    setTrigger(false);
    setSelectedDeleteId('');
  };

  const handleCancelDelete = () => {
    setTrigger(false);
    setSelectedDeleteId('');
  };

  const [riskOwners, setRiskOwners] = useState<{ itemName: string; value: string }[]>([]);

  useEffect(() => {
    getOwners(setRiskOwners);
  }, []);

  const convertIdToName = (id: string) => {
    const owner = riskOwners.find((owner) => owner.value === id);
    return owner ? owner.itemName : 'Unknown';
  };

  return (
    <div className="rounded-xl border border-border/60 bg-background p-4 sm:p-5 shadow-sm space-y-4">
      {/* Header: Export / Search / Add Risk */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            type="button"
            className="gap-1 text-xs py-2 px-4 border border-primary text-primary rounded-md"
          >
            <FiDownload className="text-sm" />
            <span>Export</span>
          </Button>
        </div>

        <div className="flex  items-center justify-end gap-5">
          <div className="w-full max-w-xs">
            <div className="relative">
              <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground" />
              <Input
                value={query}
                onChange={handleSearchChange}
                placeholder="Find"
                className="h-9 pl-8 text-xs"
              />
            </div>
          </div>

          <Link href={`/grc/integrated-risk/iro-assessment/add-iro-assessment`}>
            <Button size="sm" type="button">
              <FiPlus className="text-sm" />
              <span>Add Risk</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-border/60">
        <Table>
          <TableHeader className="bg-muted/40">
            <TableRow>
              <TableHead className="w-[80px] text-[11px] uppercase tracking-wide">
                Risk ID
              </TableHead>
              <TableHead className="text-[11px] uppercase tracking-wide">Event</TableHead>
              <TableHead className="w-[40px] text-center text-[11px] uppercase">L</TableHead>
              <TableHead className="w-[40px] text-center text-[11px] uppercase">I</TableHead>
              <TableHead className="w-[60px] text-center text-[11px] uppercase">Score</TableHead>
              <TableHead className="w-[120px] text-[11px] uppercase text-center">
                Risk Level
              </TableHead>
              <TableHead className="text-[11px] uppercase">Risk Owner</TableHead>
              <TableHead className="w-[110px] text-[11px] uppercase">Created At</TableHead>
              <TableHead className="w-[110px] text-[11px] uppercase">Status</TableHead>
              <TableHead className="w-[40px]" />
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={10} className="h-[20vh]">
                  <div className="flex items-center justify-center">
                    <Spinner />
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              risks.map((row) => (
                <TableRow key={row.id} className="text-xs">
                  <TableCell className="font-semibold">{row.code}</TableCell>
                  <TableCell>{row.riskTitle}</TableCell>
                  <TableCell className="text-center">
                    {getRiskLikelihoodNumber(row.riskLikelihood)}
                  </TableCell>
                  <TableCell className="text-center">
                    {getRiskImpactNumber(row.riskImpact)}
                  </TableCell>
                  <TableCell className="text-center font-semibold">{row.riskScore}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 justify-between">
                      <Badge
                        className={` inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          levelClasses[row.riskLevel || 'medium']
                        }`}
                      >
                        <span>{formatRiskLevel(row.riskLevel)}</span>
                      </Badge>
                      {row.riskLevel === 'critical' && <X className="w-4 h-4 text-red-500" />}
                      {row.riskLevel === 'high' && (
                        <PiWarningOctagon className="w-4 h-4 text-amber-500" />
                      )}
                      {(row.riskLevel === 'medium' || row.riskLevel === 'low') && (
                        <FaCheck className="w-4 h-4 text-green-500" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{convertIdToName(row?.riskOwner?.toString() || '')}</TableCell>
                  <TableCell>
                    {row.createdAt
                      ? new Date(row.createdAt).toLocaleDateString('en-GB', {
                          day: '2-digit',
                          month: 'short',
                          year: '2-digit',
                        })
                      : '-'}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={[
                        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium',
                        statusClasses[row.riskStatus || 'draft'],
                      ].join(' ')}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                      <span>{formatRiskStatus(row.riskStatus)}</span>
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <TableActions
                      actions={[
                        {
                          label: (
                            <>
                              <Eye className="text-success" /> View Details
                            </>
                          ),
                          link: `/grc/integrated-risk/iro-assessment/${row.id}?type=view`,
                        },
                        {
                          label: (
                            <>
                              <Edit className="text-primary" /> Edit
                            </>
                          ),
                          link: `/grc/integrated-risk/iro-assessment/${row.id}?type=edit`,
                        },
                        {
                          label: (
                            <>
                              <Trash className="text-danger" /> Delete
                            </>
                          ),
                          onClick: () => handleDelete(row.id as string),
                        },
                      ]}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}

            {risks.length === 0 && !loading && (
              <TableRow>
                <TableCell colSpan={10} className="py-8 text-center text-xs text-muted-foreground">
                  {debouncedQuery.trim() ? 'No risks match the current search.' : 'No risks found.'}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-2 py-4 max-sm:flex-col gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>
              Page {page} of {totalPages}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => goToPage(page - 1, debouncedQuery.trim() || undefined)}
              disabled={page <= 1 || loading}
              className="h-8 w-8 p-0"
            >
              <span className="sr-only">Go to previous page</span>←
            </Button>

            {/* Page numbers */}
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (page <= 3) {
                  pageNum = i + 1;
                } else if (page >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = page - 2 + i;
                }

                return (
                  <Button
                    key={pageNum}
                    variant={page === pageNum ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => goToPage(pageNum, debouncedQuery.trim() || undefined)}
                    disabled={loading}
                    className="h-8 w-8 p-0"
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => goToPage(page + 1, debouncedQuery.trim() || undefined)}
              disabled={page >= totalPages || loading}
              className="h-8 w-8 p-0"
            >
              <span className="sr-only">Go to next page</span>→
            </Button>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-2 bg-primary/10 p-3 my-5 rounded-md flex flex-wrap items-center gap-3 border-t pt-3 text-[11px] text-muted-foreground">
        <span className="font-medium">Legend:</span>

        <span>L = Likelihood (1–5)</span>
        <span>|</span>
        <span>I = Impact (1–5)</span>
        <span>|</span>
        <span>Score = L × I</span>

        <span className="inline-flex items-center gap-1">
          <FiCheck className="text-emerald-500" />
          <span className="text-emerald-600">Within Appetite</span>
        </span>

        <span className="inline-flex items-center gap-1">
          <PiWarningOctagon className="w-4 h-4 text-amber-500" />
          <span className="text-amber-600">Review Required</span>
        </span>

        <span className="inline-flex items-center gap-1">
          <FiX className="text-rose-500" />
          <span className="text-rose-600">Outside Appetite</span>
        </span>
      </div>

      {/* Delete Confirmation Dialog */}
      {trigger && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-background rounded-lg border border-border p-6 shadow-lg max-w-sm w-full mx-4">
            <h2 className="text-lg font-semibold mb-2">Are you absolutely sure?</h2>
            <p className="text-sm text-muted-foreground mb-6">
              You are about to delete this risk. This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={handleCancelDelete}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleConfirmDelete} disabled={deleteLoading}>
                {deleteLoading ? 'Deleting...' : 'Delete'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default RiskTable;
