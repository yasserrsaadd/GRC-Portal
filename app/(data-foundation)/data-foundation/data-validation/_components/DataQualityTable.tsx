"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { memo, useMemo, useState } from "react";
import {
  FiMoreVertical,
  FiTrash2
} from "react-icons/fi";


export interface DataRow {
  id: string;
  label: string;
  overallScore: number; 
  businessRuleComplianceScore: number;     
  businessRuleComplianceWeight: number;
  completenessScore: number;
  completenessWeight: number;
  crossSystemConsistencyScore: number;
  crossSystemConsistencyWeight: number;
  formatValidityScore: number;
  formatValidityWeight: number;
}

const DEFAULT_ROWS: DataRow[] = [
  {
    id: "1",
    label: "High Quality",
    overallScore: 1,
    businessRuleComplianceScore: 5,
    businessRuleComplianceWeight: 5,
    completenessScore: 6,
    completenessWeight: 7,
    crossSystemConsistencyScore: 1,
    crossSystemConsistencyWeight: 5,
    formatValidityScore: 5,
    formatValidityWeight: 8,
  },
  {
    id: "2",
    label: "High Quality",
    overallScore: 2,
    businessRuleComplianceScore: 5,
    businessRuleComplianceWeight: 15,
    completenessScore: 8,
    completenessWeight: 4,
    crossSystemConsistencyScore: 5,
    crossSystemConsistencyWeight: 8,
    formatValidityScore: 8,
    formatValidityWeight: 3,
  },
  {
    id: "3",
    label: "High Quality",
    overallScore: 3,
    businessRuleComplianceScore: 5,
    businessRuleComplianceWeight: 25,
    completenessScore: 2,
    completenessWeight: 9,
    crossSystemConsistencyScore: 3,
    crossSystemConsistencyWeight: 5,
    formatValidityScore: 4,
    formatValidityWeight: 8,
  },
  {
    id: "4",
    label: "High Quality",
    overallScore: 4,
    businessRuleComplianceScore: 4,
    businessRuleComplianceWeight: 4,
    completenessScore: 3,
    completenessWeight: 0,
    crossSystemConsistencyScore: 3,
    crossSystemConsistencyWeight: 3,
    formatValidityScore: 8,
    formatValidityWeight: 2,
  },
  {
    id: "5",
    label: "High Quality",
    overallScore: 1,
    businessRuleComplianceScore: 5,
    businessRuleComplianceWeight: 5,
    completenessScore: 6,
    completenessWeight: 7,
    crossSystemConsistencyScore: 1,
    crossSystemConsistencyWeight: 5,
    formatValidityScore: 5,
    formatValidityWeight: 8,
  },
  {
    id: "6",
    label: "High Quality",
    overallScore: 2,
    businessRuleComplianceScore: 5,
    businessRuleComplianceWeight: 15,
    completenessScore: 8,
    completenessWeight: 4,
    crossSystemConsistencyScore: 5,
    crossSystemConsistencyWeight: 8,
    formatValidityScore: 8,
    formatValidityWeight: 3,
  },
  {
    id: "7",
    label: "High Quality",
    overallScore: 3,
    businessRuleComplianceScore: 5,
    businessRuleComplianceWeight: 25,
    completenessScore: 2,
    completenessWeight: 9,
    crossSystemConsistencyScore: 3,
    crossSystemConsistencyWeight: 5,
    formatValidityScore: 4,
    formatValidityWeight: 8,
  },
  {
    id: "8",
    label: "High Quality",
    overallScore: 4,
    businessRuleComplianceScore: 4,
    businessRuleComplianceWeight: 4,
    completenessScore: 3,
    completenessWeight: 0,
    crossSystemConsistencyScore: 3,
    crossSystemConsistencyWeight: 3,
    formatValidityScore: 8,
    formatValidityWeight: 2,
  },
  {
    id: "9",
    label: "High Quality",
    overallScore: 1,
    businessRuleComplianceScore: 5,
    businessRuleComplianceWeight: 5,
    completenessScore: 6,
    completenessWeight: 7,
    crossSystemConsistencyScore: 1,
    crossSystemConsistencyWeight: 5,
    formatValidityScore: 5,
    formatValidityWeight: 8,
  },
  {
    id: "10",
    label: "High Quality",
    overallScore: 2,
    businessRuleComplianceScore: 5,
    businessRuleComplianceWeight: 15,
    completenessScore: 8,
    completenessWeight: 4,
    crossSystemConsistencyScore: 5,
    crossSystemConsistencyWeight: 8,
    formatValidityScore: 8,
    formatValidityWeight: 3,
  },
  {
    id: "11",
    label: "High Quality",
    overallScore: 3,
    businessRuleComplianceScore: 5,
    businessRuleComplianceWeight: 25,
    completenessScore: 2,
    completenessWeight: 9,
    crossSystemConsistencyScore: 3,
    crossSystemConsistencyWeight: 5,
    formatValidityScore: 4,
    formatValidityWeight: 8,
  },
  {
    id: "12",
    label: "High Quality",
    overallScore: 4,
    businessRuleComplianceScore: 4,
    businessRuleComplianceWeight: 4,
    completenessScore: 3,
    completenessWeight: 0,
    crossSystemConsistencyScore: 3,
    crossSystemConsistencyWeight: 3,
    formatValidityScore: 8,
    formatValidityWeight: 2,
  },
];


interface DataTableProps {
  rows?: DataRow[]; 
}

/* =========================
   Component
   ========================= */

const DataQualityTable = memo(function RiskTable({ rows }: DataTableProps) {
  const [query, setQuery] = useState<string>("");

  const data = useMemo<DataRow[]>(() => rows ?? DEFAULT_ROWS, [rows]);

  const filtered = useMemo<DataRow[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data;

    return data.filter((row) => {
      return (
        row.id.toLowerCase().includes(q) ||
        row.label.toLowerCase().includes(q) ||
        row.completenessWeight
      );
    });
  }, [data, query]);


  return (
    <div className="bg-background px-2 py-12">
    <h2 className="text-lg font-semibold mb-4">Previous Data Quality Report</h2>
      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-border/60 dark:border-background">
        <Table>
          <TableHeader className="bg-muted/40">
            <TableRow>
              
              <TableHead className="text-[11px] uppercase tracking-wide">
              Label
              </TableHead>
              <TableHead className="w-[40px] text-center text-[11px] uppercase">
              Overall score	
              </TableHead>
              <TableHead className="w-[40px] text-center text-[11px] uppercase">
              Business rule compliance score	
              </TableHead>
              <TableHead className="w-[60px] text-center text-[11px] uppercase">
              Business rule compliance weight	
              </TableHead>
              <TableHead className="w-[120px] text-[11px] uppercase">
              Completeness score	
              </TableHead>
              <TableHead className="text-[11px] uppercase">
              Completeness weight	
              </TableHead>
              <TableHead className="w-[110px] text-[11px] uppercase">
              Cross system consistency score	
              </TableHead>
              <TableHead className="w-[110px] text-[11px] uppercase">
              Cross system consistency weight	
              </TableHead>
              <TableHead className="w-[110px] text-[11px] uppercase">
              Format validity score		
              </TableHead>
              <TableHead className="w-[110px] text-[11px] uppercase">
              Format validity weight		
              </TableHead>
              <TableHead className="w-[40px]" />
            </TableRow>
          </TableHeader>

          <TableBody>
            {filtered.map((row) => (
              <TableRow key={row.id} className="text-xs">
                <TableCell>{row.label}</TableCell>
                <TableCell className="text-center">{row.overallScore}</TableCell>
                <TableCell className="text-center">{row.businessRuleComplianceScore}</TableCell>
                <TableCell className="text-center font-semibold">
                  {row.businessRuleComplianceWeight}
                </TableCell>
                <TableCell className="text-center">{row.completenessScore}</TableCell>
                <TableCell className="text-center">{row.completenessWeight}</TableCell>
                <TableCell className="text-center">{row.crossSystemConsistencyScore}</TableCell>
                <TableCell className="text-center">{row.crossSystemConsistencyWeight}</TableCell>
                <TableCell className="text-center">{row.formatValidityScore}</TableCell>
                <TableCell className="text-center">{row.formatValidityWeight}</TableCell>
                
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
                      
                      <DropdownMenuItem className="flex items-center gap-2 text-xs text-red-600 focus:bg-rose-50 focus:text-red-700">
                        <FiTrash2 className="text-[13px] text-red-500" />
                        <span>Delete</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      
    </div>
  );
});

export default DataQualityTable;
