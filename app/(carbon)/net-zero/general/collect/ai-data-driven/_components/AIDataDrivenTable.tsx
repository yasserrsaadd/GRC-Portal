"use client";

import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAiDataDrivenStore } from "@/lib/stores/useAiDataDrivenStore";
import { ExtractedDataItem } from "@/lib/types/collect.types";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiDeleteBin6Line,
} from "react-icons/ri";
import EditDataPopUp from "./EditDataPopUp";
import ViewPDF from "./ViewPDF";

export default function AIDataDrivenTable() {
  const [currentPage, setCurrentPage] = useState(1);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const { t } = useTranslation();
  
  const {
    data: items,
    loading: dataLoading,
    deleteLoading,
    handleGetData,
    handleDeleteData,
  } = useAiDataDrivenStore();
  const rowsPerPage = 10;
  const totalPages = Math.ceil((items?.length ?? 0) / rowsPerPage);

  useEffect(() => {
    handleGetData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentData = useMemo(() => {
    return (
      items?.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
      ) || []
    );
  }, [items, currentPage]);

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const rows = currentData?.map(({ id, data, file_url }: ExtractedDataItem) => {
    return (
      <TableRow
        key={id}
        className="text-sm font-bold text-center text-muted dark:bg-[var(--bg-elevated)] dark:text-white"
      >
        <TableCell>
          <Button
            variant="destructive"
            size="icon"
            onClick={async () => {
              setDeletingId(id);
              try {
                await handleDeleteData(id);
              } finally {
                setDeletingId(null);
              }
            }}
            disabled={!!deletingId}
          >
            {deletingId === id ? <Spinner /> : <RiDeleteBin6Line className="h-4 w-4" />}
          </Button>
        </TableCell>
        <TableCell>
          <EditDataPopUp data={data} id={id} />
        </TableCell>
        <TableCell>
          <ViewPDF pdfUrl={file_url} text="" />
        </TableCell>
        <TableCell className="text-nowrap">{data["Billing Period"]}</TableCell>
        <TableCell>{data["Cost per kWh"]?.toFixed(2)}</TableCell>
        <TableCell>{data["Customer Number"]}</TableCell>
        <TableCell>{data["Statement Date"]}</TableCell>
        <TableCell>{data["Total Energy Cost (excl. VAT)"]}</TableCell>
        <TableCell>{data["Total Energy Cost (incl. VAT)"]}</TableCell>
        <TableCell>{data["Total kWh Consumed"]}</TableCell>
      </TableRow>
    );
  });

  return (
    <div className="bg-[var(--bg-section)] mt-7 dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] p-4 rounded-lg">
      <ScrollArea className="bg-white shadow-lg rounded-xl dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
        <Table className="p-2 my-1">
          <TableHeader className="Data-Table-Ai-View bg-[var(--bg-inset)] dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
            <TableRow>
              <TableHead className="text-center text-[var(--text-primary)] dark:text-[var(--text-primary)] Delete-the-ai-record">
                Delete
              </TableHead>
              <TableHead className="text-center text-[var(--text-primary)] dark:text-[var(--text-primary)] Edit-the-ai-record">
                Edit
              </TableHead>
              <TableHead className="text-center dark:text-white Open-a-detailed-view-of-the-record text-[var(--text-primary)] text-nowrap">
                View File
              </TableHead>
              <TableHead className="text-center dark:text-white text-[var(--text-primary)]">
                Billing Period
              </TableHead>
              <TableHead className="text-center text-[var(--text-primary)] dark:text-white">
                Cost per kWh
              </TableHead>
              <TableHead className="text-center text-[var(--text-primary)] dark:text-white">
                Customer Number
              </TableHead>
              <TableHead className="text-center text-[var(--text-primary)] dark:text-white">
                Statement Date
              </TableHead>
              <TableHead className="text-center text-[var(--text-primary)] dark:text-white">
                Total Energy Cost (excl. VAT)
              </TableHead>
              <TableHead className="text-center text-[var(--text-primary)] dark:text-white">
                Total Energy Cost (incl. VAT)
              </TableHead>
              <TableHead className="text-center text-[var(--text-primary)] dark:text-white">
                Total kWh Consumed
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {dataLoading ? (
              <TableRow>
                <TableCell colSpan={10} className="h-24 text-center">
                  <Spinner />
                </TableCell>
              </TableRow>
            ) : rows.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={10} className="h-24 text-center">
                    No data found.
                    </TableCell>
                </TableRow>
            ) : (
                rows
            )}
            </TableBody>
        </Table>
      </ScrollArea>
      <div className="md:flex justify-between items-center mt-5">
        <p className="text-sm text-gray-600 font-bold dark:text-gray-300">
          {items && items.length > 0
            ? t("showingData", {
                start: (currentPage - 1) * rowsPerPage + 1,
                end: Math.min(currentPage * rowsPerPage, items.length),
                total: items.length,
              })
            : "No data"}
        </p>
        <div
          className={`flex justify-center items-center mt-5 gap-2 md:mt-0 ${
            !items?.length && "hidden"
          }`}
        >
          <Button
            variant="outline"
            size="icon"
            onClick={handlePrevPage}
            disabled={currentPage === 1}
          >
            <RiArrowLeftSLine className="h-5 w-5" />
          </Button>
          <span className="text-sm font-medium">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
          >
            <RiArrowRightSLine className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
