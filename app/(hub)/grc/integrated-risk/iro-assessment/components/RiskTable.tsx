"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import { ChangeEvent, memo, useMemo, useState } from "react";
import {
  FiCheck,
  FiDownload,
  FiEdit2,
  FiEye,
  FiMoreVertical,
  FiPlus,
  FiSearch,
  FiTrash2,
  FiX,
} from "react-icons/fi";

/* =========================
   Types
   ========================= */

type RiskLevel = "Low" | "Medium" | "High" | "Critical";
type RiskStatus = "Pending" | "Open" | "Closed";

export interface RiskRow {
  id: string;
  event: string;
  likelihood: number; // L
  impact: number;     // I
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
    id: "IM055",
    event: "Supplier Labor Rights Violation",
    likelihood: 1,
    impact: 5,
    score: 5,
    level: "Medium",
    owner: "Jane Doe; Compliance Manager",
    dueDate: "15 Nov 25",
    status: "Pending",
  },
  {
    id: "IM056",
    event: "Unauthorized User Access Provisioning",
    likelihood: 2,
    impact: 5,
    score: 15,
    level: "Critical",
    owner: "John Smith; IT Risk Manager",
    dueDate: "15 Nov 25",
    status: "Pending",
  },
  {
    id: "IM057",
    event: "Carbon Emission Reporting Inaccuracy",
    likelihood: 3,
    impact: 5,
    score: 25,
    level: "High",
    owner: "Sarah Lee; Sustainability Lead",
    dueDate: "15 Nov 25",
    status: "Pending",
  },
  {
    id: "IM058",
    event: "Carbon Emission Reporting Inaccuracy",
    likelihood: 4,
    impact: 4,
    score: 4,
    level: "Medium",
    owner: "Sarah Lee; Sustainability Lead",
    dueDate: "15 Nov 25",
    status: "Pending",
  },
];

/* =========================
   Helpers
   ========================= */

const levelClasses: Record<RiskLevel, string> = {
  Low: "bg-emerald-50 text-emerald-700 border border-emerald-100",
  Medium: "bg-amber-50 text-amber-700 border border-amber-100",
  High: "bg-sky-50 text-sky-700 border border-sky-100",
  Critical: "bg-rose-50 text-rose-700 border border-rose-100",
};

const statusClasses: Record<RiskStatus, string> = {
  Pending: "bg-slate-100 text-slate-700 border border-slate-200",
  Open: "bg-sky-50 text-sky-700 border border-sky-100",
  Closed: "bg-emerald-50 text-emerald-700 border border-emerald-100",
};

interface RiskTableProps {
  rows?: RiskRow[]; // لو ما بعتش rows هيستخدم DEFAULT_ROWS
}

/* =========================
   Component
   ========================= */

const RiskTable = memo(function RiskTable({ rows }: RiskTableProps) {
  const [query, setQuery] = useState<string>("");

  const data = useMemo<RiskRow[]>(() => rows ?? DEFAULT_ROWS, [rows]);

  const filtered = useMemo<RiskRow[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data;

    return data.filter((row) => {
      return (
        row.id.toLowerCase().includes(q) ||
        row.event.toLowerCase().includes(q) ||
        row.owner.toLowerCase().includes(q)
      );
    });
  }, [data, query]);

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
            className="gap-1 text-xs"
          >
            <FiDownload className="text-sm" />
            <span>Export</span>
          </Button>
        </div>

        <div className="flex flex-1 items-center justify-center">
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
        </div>

        <div className="flex items-center justify-end">
          <Link href={`/grc/integrated-risk/iro-assessment/add-iro-assessment`}>
            <Button
              size="sm"
              type="button"
              className="gap-1 text-xs bg-emerald-500 hover:bg-emerald-600 text-white"
            >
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
              <TableHead className="text-[11px] uppercase tracking-wide">
                Event
              </TableHead>
              <TableHead className="w-[40px] text-center text-[11px] uppercase">
                L
              </TableHead>
              <TableHead className="w-[40px] text-center text-[11px] uppercase">
                I
              </TableHead>
              <TableHead className="w-[60px] text-center text-[11px] uppercase">
                Score
              </TableHead>
              <TableHead className="w-[120px] text-[11px] uppercase">
                Risk Level
              </TableHead>
              <TableHead className="text-[11px] uppercase">
                Risk Owner
              </TableHead>
              <TableHead className="w-[110px] text-[11px] uppercase">
                Due Date
              </TableHead>
              <TableHead className="w-[110px] text-[11px] uppercase">
                Risk Level
              </TableHead>
              <TableHead className="w-[40px]" />
            </TableRow>
          </TableHeader>

          <TableBody>
            {filtered.map((row) => (
              <TableRow key={row.id} className="text-xs">
                <TableCell className="font-semibold">{row.id}</TableCell>
                <TableCell>{row.event}</TableCell>
                <TableCell className="text-center">{row.likelihood}</TableCell>
                <TableCell className="text-center">{row.impact}</TableCell>
                <TableCell className="text-center font-semibold">
                  {row.score}
                </TableCell>
                <TableCell>
                  <Badge
                    className={[
                      "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
                      levelClasses[row.level],
                    ].join(" ")}
                  >
                    {row.level === "Critical" && (
                      <FiX className="text-[10px]" />
                    )}
                    {row.level === "High" && (
                      <span className="text-[10px] leading-none">↑</span>
                    )}
                    {row.level === "Medium" && (
                      <span className="text-[10px] leading-none">●</span>
                    )}
                    <span>{row.level}</span>
                  </Badge>
                </TableCell>
                <TableCell>{row.owner}</TableCell>
                <TableCell>{row.dueDate}</TableCell>
                <TableCell>
                  <Badge
                    className={[
                      "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
                      statusClasses[row.status],
                    ].join(" ")}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                    <span>{row.status}</span>
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-muted"
                      >
                        <FiMoreVertical className="text-sm text-muted-foreground" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="end"
                      className="min-w-[150px] rounded-lg border bg-white shadow-lg"
                    >
                      <DropdownMenuItem className="flex items-center gap-2 text-xs focus:bg-slate-100">
                        <FiEye className="text-[13px] text-slate-700" />
                        <span>View Details</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="flex items-center gap-2 text-xs focus:bg-cyan-50">
                        <FiEdit2 className="text-[13px] text-emerald-600" />
                        <span>Edit Control</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="flex items-center gap-2 text-xs text-red-600 focus:bg-rose-50 focus:text-red-700">
                        <FiTrash2 className="text-[13px] text-red-500" />
                        <span>Delete</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}

            {filtered.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={10}
                  className="py-8 text-center text-xs text-muted-foreground"
                >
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
