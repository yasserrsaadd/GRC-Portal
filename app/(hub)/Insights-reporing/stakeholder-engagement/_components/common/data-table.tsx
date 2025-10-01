"use client"

import * as React from "react"
import { MdOutlineFileDownload } from "react-icons/md";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  PaginationState,
  useReactTable,
} from "@tanstack/react-table"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { Button } from "@/components/common"
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog"

type FilterConfig = {
  column: string;
  label?: string;
  placeholder?: string;
  options: { value: string; label: string }[];
};

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, any>[]
  data: TData[]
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
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5,
  })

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
      columnFilters
    },
    initialState: {
      pagination: {
        pageSize: 5
      }
    }
  })

  const pageCount = Math.ceil(table.getFilteredRowModel().rows.length / pagination.pageSize)

  return (
    <div className="border border-subtle p-4 rounded-md bg-white dark:bg-[#161616]">

      <div className="flex flex-col gap-5 md:flex-row justify-between items-center">
        {/* Filters */}
        <div className="flex items-center space-x-4">
          {filterConfigs.map((config) => (
            <div key={config.column} className="flex flex-col">

              {config.label && <label className="text-sm font-medium mb-1">{config.label}</label>}

              <Select
                value={(table.getColumn(config.column)?.getFilterValue() as string | undefined) ?? ""}
                onValueChange={(value) => {
                  table.getColumn(config.column)?.setFilterValue(value === "all" ? undefined : value);
                }}
              >
                <SelectTrigger className="w-[120px] border-subtle text-muted">
                  <SelectValue placeholder={config.placeholder || "Select..."} />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-[#161619] border-subtle">
                  <SelectItem value="all" className="hover:text-on-accent focus:text-on-accent cursor-pointer">All</SelectItem>
                  {config.options.map((option) => (
                    <SelectItem key={option.value} value={option.value} className="hover:text-on-accent cursor-pointer data-[state=checked]:bg-white dark:data-[state=checked]:bg-[#161619] hover:data-[state=checked]:bg-accent">
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 items-center">

          {/* Dialogs here*/}
          {dialogs?.map((dialog, index) => (
            <Dialog key={index} open={dialog.open} onOpenChange={dialog.onOpenChange}>
              <DialogTrigger asChild>{dialog.trigger}</DialogTrigger>
              <DialogContent className={`bg-white dark:bg-[#161616] w-full ${dialog.width || ""}`}>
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
          <TableHeader className="bg-[#F5F4F5] dark:bg-[#161610]">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="border-subtle text-secondery">
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} className="p-4 text-center">
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  className="border-subtle text-muted  hover:bg-[#F8F9FA] dark:hover:bg-[#161619]"
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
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

      {/* <div className="flex items-center mt-4">
          
          <div className="space-x-2 flex ml-auto">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>
      </div>
    </div> */}

      {/* pagination */}
      <div className="flex items-center justify-end space-x-2 mt-5">
        <Pagination>
          <PaginationContent>
            {/* prev*/}
            <PaginationItem>
              <PaginationPrevious
                onClick={() => table.previousPage()}
                className={table.getCanPreviousPage() ? "cursor-pointer hover:text-on-accent text-muted  text-[13px]" : "pointer-events-none opacity-50"}
              />
            </PaginationItem>

            {/* pages numbers */}
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((pageNum) => (
              <PaginationItem key={pageNum} className="cursor-pointer">
                <PaginationLink
                  onClick={() => table.setPageIndex(pageNum - 1)}
                  isActive={table.getState().pagination.pageIndex === pageNum - 1}
                  className={
                    `${table.getState().pagination.pageIndex === pageNum - 1
                      ? "border-0 bg-accent text-on-accent hover:bg-accent-hover"
                      : "border-0 bg-transparent text-muted hover:bg-accent-hover hover:text-on-accent"} text-[13px]`
                  }
                >
                  {pageNum}
                </PaginationLink>
              </PaginationItem>
            ))}

            {/* next */}
            <PaginationItem>
              <PaginationNext
                onClick={() => table.nextPage()}
                className={table.getCanNextPage() ? "cursor-pointer hover:text-on-accent text-muted  text-[13px]" : "pointer-events-none opacity-50"}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  )
}