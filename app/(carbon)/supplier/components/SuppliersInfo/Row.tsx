/* eslint-disable no-unused-vars */
"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { TableCell, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { Supplier } from "../../lib/types";
import RowActions from "./RowActions";
import StatusBadge, { statusStyles } from "./StatusBadge";

const formatEmissions = (n: number) => `${n.toLocaleString()} tCO2e`;

type Props = {
  row: Supplier;
  checked: boolean;
  onToggle: (checked: boolean) => void;
};

export default function Row({ row, checked, onToggle }: Props) {
  return (
    <TableRow className="hover:bg-muted/40">
      <TableCell>
        <Checkbox
          checked={checked}
          onCheckedChange={(c) => onToggle(Boolean(c))}
          aria-label={`Select ${row.name}`}
        />
      </TableCell>
      <TableCell className="font-semibold">{row.name}</TableCell>
      <TableCell className="text-zinc-600">{row.contact}</TableCell>
      <TableCell>{row.region}</TableCell>
      <TableCell>{row.sector}</TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <span className={cn("inline-block size-2.5 rounded-full", statusStyles[row.status].dot)} />
          <StatusBadge status={row.status} />
        </div>
      </TableCell>
      <TableCell className="text-right font-medium">
        {formatEmissions(row.emissions)}
      </TableCell>
      <TableCell>
        <div className="flex justify-end">
          <RowActions supplier={row} />
        </div>
      </TableCell>
    </TableRow>
  );
}
