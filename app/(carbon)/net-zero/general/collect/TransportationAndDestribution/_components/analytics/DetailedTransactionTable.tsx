"use client"; // Required for state and event handlers

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"; // Corrected Pagination imports
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"; // Corrected Select imports
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"; // Import shadcn/ui AlertDialog
import { ScrollArea } from "@/components/ui/scroll-area";
import { companiesData, TABLE_HEADERS } from "@/lib/constants";
import { ExportIcon } from "@/public/assets/icons";
import { Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CiEdit } from "react-icons/ci";
import { IoEyeOutline, IoTrashOutline } from "react-icons/io5";

// Define a type for your row data for better type safety
type CompanyData = (typeof companiesData)[0] & { id: string | number }; // Add an ID field

const DetailedTransactionTable = () => {
  const PAGE_SIZE = 5;
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]); // Specify type
  const [selectAll, setSelectAll] = useState(false);

  // Add mock IDs to your data for selection to work properly
  const dataWithIds = companiesData.map((row, i) => ({ ...row, id: `id-${i}` }));

  const paginatedData = dataWithIds.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const allCurrentPageSelected =
    paginatedData.every((row) => selected.includes(row.id)) &&
    paginatedData.length > 0;

  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked);
    if (checked) {
      const currentPageIds = paginatedData.map((row) => row.id);
      setSelected((prev) => Array.from(new Set([...prev, ...currentPageIds])));
    } else {
      const currentPageIds = paginatedData.map((row) => row.id);
      setSelected((prev) => prev.filter((id) => !currentPageIds.includes(id)));
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    if (checked) {
      setSelected((prev) => [...prev, id]);
    } else {
      setSelected((prev) => prev.filter((item) => item !== id));
    }
  };

  // Dummy delete handler
  const handleDelete = (rowId: string | number) => {
    // TODO: Add your API call logic here
    // e.g., fetch(`/risk/${rowId}`, { method: 'DELETE' })
    //   .then(() => {
    //     console.log('Deleted:', rowId);
    //     // refreshFn(); // Call your data refresh function
    //   })
    //   .catch(err => console.error(err));
    console.log("Deleting item with ID:", rowId);
  };

  return (
    <div className="dark:bg-[var(--bg-elevated)]">
      <div className="flex items-center justify-between lg:flex-row flex-col gap-2">
        Detailed Transaction Table
        <Button className="bg-primary hover:bg-[var(--accent-hover)] text-[var(--text-on-accent)] px-4 py-2 rounded-md ml-auto flex items-center justify-between gap-2">
          <ExportIcon />
          <span className="font-bold text-md">Export</span>
        </Button>
      </div>

      <div className="flex lg:flex-row flex-col gap-2 mt-5">
        <div className=" relative w-full">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            className="w-full pl-8" // Add padding to make space for the icon
            placeholder="Search ..."
          />
        </div>

        <Select>
          <SelectTrigger className="w-full lg:w-[180px]">
            <SelectValue placeholder="Filter" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">Filter 1</SelectItem>
            <SelectItem value="2">Filter 2</SelectItem>
            <SelectItem value="3">Filter 3</SelectItem>
            <SelectItem value="4">Filter 4</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="dark:bg-[var(--bg-elevated)] bg-white relative overflow-hidden mt-5">
        <ScrollArea>
          <Table>
            <TableHeader>
              <TableRow className="bg-[var(--bg-inset)] dark:bg-[var(--bg-elevated)]">
                <TableHead className="p-3 w-[50px]">
                  <Checkbox
                    checked={
                      allCurrentPageSelected
                        ? true
                        : selected.length > 0
                          ? "indeterminate"
                          : false
                    }
                    onCheckedChange={(checked) =>
                      handleSelectAll(checked === true)
                    }
                    aria-label="Select all URLs"
                  />
                </TableHead>
                {TABLE_HEADERS.map((header) => (
                  <TableHead key={header} className="p-3">
                    {header}
                  </TableHead>
                ))}
                <TableHead className="p-3">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((row) => (
                <TableRow key={row.id} className="hover:bg-muted">
                  <TableCell className="p-3">
                    <Checkbox
                      checked={selected.includes(row.id)}
                      onCheckedChange={(checked) =>
                        handleSelectRow(row.id, checked === true)
                      }
                      aria-label={`Select row ${row.id}`}
                    />
                  </TableCell>
                  <TableCell className="p-3">{row.company}</TableCell>
                  <TableCell className="p-3">{row.industry}</TableCell>
                  <TableCell className="p-3">{row.E}</TableCell>
                  <TableCell className="p-3">{row.S}</TableCell>
                  <TableCell className="p-3">{row.G}</TableCell>
                  <TableCell className="p-3">{row.YoYChange}</TableCell>
                  <TableCell className="p-3">{row.lastAssessment}</TableCell>
                  <TableCell className="p-3">
                    <div className="flex w-fit gap-1">
                      <Button variant="ghost" className="hover:bg-gray-100" size="icon" asChild>
                        <Link href="#">
                          <IoEyeOutline className="text-primary h-4 w-4" />
                        </Link>
                      </Button>

                      <Button variant="ghost" className="hover:bg-gray-100" size="icon" asChild>
                        <Link href="#">
                          <CiEdit className="text-primary h-4 w-4" />
                        </Link>
                      </Button>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" className="hover:bg-[var(--bg-destructive-soft)]" size="icon">
                            <IoTrashOutline className="text-destructive h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Are you absolutely sure?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will
                              permanently delete this item and remove its
                              data from our servers.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(row.id)}
                              className="text-destructive hover:text-[var(--text-destructive)] "
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>

                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>

        {/* --- Corrected shadcn/ui Pagination --- */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-gray-500">
            Showing {(page - 1) * PAGE_SIZE + 1} to{" "}
            {Math.min(page * PAGE_SIZE, dataWithIds.length)} of{" "}
            {dataWithIds.length}
          </span>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setPage((prev) => Math.max(prev - 1, 1));
                  }}
                  // Disable if on the first page
                  className={page === 1 ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>
              {/* You can map page numbers here if needed */}
              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setPage((prev) =>
                      Math.min(
                        prev + 1,
                        Math.ceil(dataWithIds.length / PAGE_SIZE)
                      )
                    );
                  }}
                  // Disable if on the last page
                  className={
                    page === Math.ceil(dataWithIds.length / PAGE_SIZE)
                      ? "pointer-events-none opacity-50"
                      : ""
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </div>
  );
};

export default DetailedTransactionTable;