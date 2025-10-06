"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type Column<T> = {
  key: keyof T;
  label: string;
  className?: string;
  hideOnMobile?: boolean;
  // eslint-disable-next-line no-undef, no-unused-vars
  render?: (row: T) => React.ReactNode;
};

type ReusableTableProps<T> = {
  columns: Column<T>[];
  data: T[];
};

export function ReusableTable<T extends { id: string }>({
  columns,
  data,
}: ReusableTableProps<T>) {
  return (
    <div className="overflow-x-auto w-full ">
      <Table className="min-w-full">
        <TableHeader>
          <TableRow>
            {columns.map((col) => (
              <TableHead
                key={col.key as string}
                className={col.hideOnMobile ? "hidden md:table-cell" : ""}
              >
                {col.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((row) => (
            <TableRow key={row.id}>
              {columns.map((col) => (
                <TableCell
                  key={col.key as string}
                  className={col.hideOnMobile ? "hidden md:table-cell" : ""}
                >
                  {col.render ? col.render(row) : String(row[col.key])}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
