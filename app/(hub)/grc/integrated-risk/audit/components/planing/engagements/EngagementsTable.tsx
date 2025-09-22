"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function EngagementsTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Engagement</TableHead>
          <TableHead>Eng. Objective</TableHead>
          <TableHead>Eng. Scope</TableHead>
          <TableHead>Audit Lead</TableHead>
          <TableHead>Process Owner</TableHead>
          <TableHead>Priority</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Start</TableHead>
          <TableHead>End</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        <TableRow>
          <TableCell className="font-semibold">test</TableCell>
          <TableCell>test</TableCell>
          <TableCell>test</TableCell>
          <TableCell>-</TableCell>
          <TableCell>User</TableCell>
          <TableCell>
            <span className="px-2 py-1 text-xs rounded bg-color-page text-color-primary">
              Medium
            </span>
          </TableCell>
          <TableCell>Planned</TableCell>
          <TableCell>16/09/2025</TableCell>
          <TableCell>16/09/2025</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
