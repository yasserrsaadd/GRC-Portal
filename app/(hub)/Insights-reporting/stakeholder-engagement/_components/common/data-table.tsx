'use client';

import { Button } from '@/components/common';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  type PaginationState,
  useReactTable,
} from '@tanstack/react-table';
import * as React from 'react';
import { MdOutlineFileDownload } from 'react-icons/md';

type FilterConfig = {
  column: string;
  label?: string;
  placeholder?: string;
  options: { value: string; label: string }[];
};

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, any>[];
  data: TData[];
  filterConfigs?: FilterConfig[];
  onExport?: () => void;
  dialogs?: {
    trigger: React.ReactNode;
    content: React.ReactNode;
    open?: boolean;
    width?: string;
    onOpenChange?: (open: boolean) => void;
  }[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
  dialogs,
  onExport,
  filterConfigs = [],
}: DataTableProps<TData, TValue>) {
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5,
  });

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    state: {
      pagination,
      columnFilters,
    },
    initialState: {
      pagination: {
        pageSize: 5,
      },
    },
  });

  const pageCount = Math.ceil(table.getFilteredRowModel().rows.length / pagination.pageSize);

  // generate  pagination numbers
  const getPaginationRange = () => {
    const currentPage = table.getState().pagination.pageIndex + 1;
    const delta = 2;
    const range: number[] = [];
    const rangeWithDots: (number | string)[] = [];
    let l: number | undefined;

    range.push(1);

    for (let i = currentPage - delta; i <= currentPage + delta; i++) {
      if (i > 1 && i < pageCount) {
        range.push(i);
      }
    }

    if (pageCount > 1) {
      range.push(pageCount);
    }

    range.forEach((i) => {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      l = i;
    });

    return rangeWithDots;
  };

  return (
    <div className="border border-subtle p-4 rounded-md bg-bg-2">
      <div className="flex flex-col gap-5 sm:flex-row justify-between items-center">
        {/* Filters */}
        <div className="flex items-center space-x-4">
          {filterConfigs.map((config) => (
            <div key={config.column} className="flex flex-col">
              {config.label && <label className="text-sm font-medium mb-1">{config.label}</label>}

              <Select
                value={
                  (table.getColumn(config.column)?.getFilterValue() as string | undefined) ?? ''
                }
                onValueChange={(value) => {
                  table
                    .getColumn(config.column)
                    ?.setFilterValue(value === 'all' ? undefined : value);
                }}
              >
                <SelectTrigger className="w-[120px] border-subtle text-text-muted">
                  <SelectValue placeholder={config.placeholder || 'Select...'} />
                </SelectTrigger>
                <SelectContent className="bg-bg-2 border-subtle">
                  <SelectItem
                    value="all"
                    className="hover:text-primary focus:text-primary cursor-pointer"
                  >
                    All
                  </SelectItem>
                  {config.options.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                      className="hover:text-primary cursor-pointer data-[state=checked]:bg-bg-2 hover:data-[state=checked]:bg-primary-muted"
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-4 items-center">
          {/* Dialogs */}
          {dialogs?.map((dialog, index) => (
            <Dialog key={index} open={dialog.open} onOpenChange={dialog.onOpenChange}>
              <DialogTrigger asChild>{dialog.trigger}</DialogTrigger>
              <DialogContent className={`bg-bg-2 w-full ${dialog.width || ''}`}>
                {dialog.content}
              </DialogContent>
            </Dialog>
          ))}

          {onExport && (
            <Button
              variant="primary"
              className="flex items-center gap-1 font-semibold py-2"
              onClick={onExport}
            >
              <MdOutlineFileDownload size={18} /> Export
            </Button>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-md border border-subtle mt-5">
        <Table>
          <TableHeader className="bg-bg-4">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="border-subtle text-secondary">
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} className="p-4 text-center">
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  className="border-subtle text-text-muted hover:bg-bg-4"
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="py-7 px-3 text-center whitespace-normal">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-end space-x-2 mt-5">
        <Pagination>
          <PaginationContent>
            {/* Previous button */}
            <PaginationItem>
              <PaginationPrevious
                onClick={() => table.previousPage()}
                className={
                  table.getCanPreviousPage()
                    ? 'cursor-pointer hover:text-primary text-text-muted text-[13px]'
                    : 'pointer-events-none opacity-50'
                }
              />
            </PaginationItem>

            {/* page numbers with ellipsis */}
            {getPaginationRange().map((pageNum, index) => (
              <PaginationItem key={`${pageNum}-${index}`} className="cursor-pointer">
                {pageNum === '...' ? (
                  <span className="px-4 text-text-muted">...</span>
                ) : (
                  // Page number button
                  <PaginationLink
                    onClick={() => table.setPageIndex((pageNum as number) - 1)}
                    isActive={table.getState().pagination.pageIndex === (pageNum as number) - 1}
                    className={`${
                      table.getState().pagination.pageIndex === (pageNum as number) - 1
                        ? 'border-0 bg-primary text-bg-1 hover:bg-primary-hover'
                        : 'border-0 bg-transparent text-text-muted hover:bg-primary-muted hover:text-primary'
                    } text-[13px]`}
                  >
                    {pageNum}
                  </PaginationLink>
                )}
              </PaginationItem>
            ))}

            {/* Next button */}
            <PaginationItem>
              <PaginationNext
                onClick={() => table.nextPage()}
                className={
                  table.getCanNextPage()
                    ? 'cursor-pointer hover:text-on-accent text-muted  text-[13px]'
                    : 'pointer-events-none opacity-50'
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
