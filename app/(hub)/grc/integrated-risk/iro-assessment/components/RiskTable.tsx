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
import { IRiskResponse } from '@/lib/types/integrated-risk-iro.types';
import { Edit, Eye, Trash, X } from 'lucide-react';
import Link from 'next/link';
import { ChangeEvent, memo, useMemo, useState } from 'react';
import { FaCheck } from 'react-icons/fa';
import { FiCheck, FiDownload, FiPlus, FiSearch, FiX } from 'react-icons/fi';
import { PiWarningOctagon } from 'react-icons/pi';
import { getRiskImpactNumber, getRiskLikelihoodNumber } from '../_components/utils/riskFormUtils';
import { useRiskStore } from '../store';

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
   Mock data (exactly as design)
   ========================= */

const DEFAULT_ROWS: RiskRow[] = [
  {
    id: 'IM055',
    event: 'Supplier Labor Rights Violation',
    likelihood: 1,
    impact: 5,
    score: 5,
    level: 'Medium',
    owner: 'Jane Doe; Compliance Manager',
    dueDate: '15 Nov 25',
    status: 'Pending',
  },
  {
    id: 'IM056',
    event: 'Unauthorized User Access Provisioning',
    likelihood: 2,
    impact: 5,
    score: 15,
    level: 'Critical',
    owner: 'John Smith; IT Risk Manager',
    dueDate: '15 Nov 25',
    status: 'Pending',
  },
  {
    id: 'IM057',
    event: 'Carbon Emission Reporting Inaccuracy',
    likelihood: 3,
    impact: 5,
    score: 25,
    level: 'High',
    owner: 'Sarah Lee; Sustainability Lead',
    dueDate: '15 Nov 25',
    status: 'Pending',
  },
  {
    id: 'IM058',
    event: 'Carbon Emission Reporting Inaccuracy',
    likelihood: 4,
    impact: 4,
    score: 4,
    level: 'Medium',
    owner: 'Sarah Lee; Sustainability Lead',
    dueDate: '15 Nov 25',
    status: 'Pending',
  },
];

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

interface RiskTableProps {
  rows?: RiskRow[]; // لو ما بعتش rows هيستخدم DEFAULT_ROWS
}

const handleDelete = (id: string) => {
  console.log('Deleting:', id);
};

/* =========================
   Component
   ========================= */

const RiskTable = memo(function RiskTable() {
  const [query, setQuery] = useState<string>('');
  const { loading, error, page, totalPages, risks } = useRiskStore();

  const filtered = useMemo<IRiskResponse[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return risks;

    return risks.filter((risk) => {
      return (
        risk.id?.toLowerCase().includes(q) ||
        risk.riskTitle?.toLowerCase().includes(q) ||
        risk.riskLevel?.toLowerCase().includes(q)
      );
    });
  }, [risks, query]);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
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
              <TableHead className="w-[120px] text-[11px] uppercase">Risk Level</TableHead>
              <TableHead className="text-[11px] uppercase">Risk Owner</TableHead>
              <TableHead className="w-[110px] text-[11px] uppercase">Due Date</TableHead>
              <TableHead className="w-[110px] text-[11px] uppercase">Risk Level</TableHead>
              <TableHead className="w-[40px]" />
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              <div className="flex items-center justify-center h-[20vh]">
                <Spinner />
              </div>
            ) : (
              filtered.map((row) => (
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
                    <div className="flex items-center gap-2">
                      <Badge
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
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
                  <TableCell>{row.riskOwner}</TableCell>
                  <TableCell>{'15 Nov 25'}</TableCell>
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
                              <Eye className="text-muted-foreground" /> View Details
                            </>
                          ),
                          link: `/grc/integrated-risk/iro-assessment${row.id}?type=view`,
                        },
                        {
                          label: (
                            <>
                              <Edit className="text-primary" /> Edit
                            </>
                          ),
                          link: `/grc/integrated-risk/iro-assessment${row.id}?type=edit`,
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

            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={10} className="py-8 text-center text-xs text-muted-foreground">
                  No risks match the current search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Legend */}
      <div className="mt-2 flex flex-wrap items-center gap-3 border-t pt-3 text-[11px] text-muted-foreground">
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
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="text-amber-600">Review Required</span>
        </span>

        <span className="inline-flex items-center gap-1">
          <FiX className="text-rose-500" />
          <span className="text-rose-600">Outside Appetite</span>
        </span>
      </div>
    </div>
  );
});

export default RiskTable;
