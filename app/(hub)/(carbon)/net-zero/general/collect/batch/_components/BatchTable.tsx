"use client";

import axios from "axios";
import Cookies from "js-cookie";
import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

import { AiOutlineExport } from "react-icons/ai";
import { CiSearch } from "react-icons/ci";
import { GoDatabase } from "react-icons/go";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { AssetType, BatchData, BatchDataSet, StatusMap } from "@/lib/types/collect.types";
import CollectMultiselectFilter from "../../manuals/_components/CollectMultiselectFilter";
import BatchInputPopUp from "./BatchInputPopUp";
import { Spinner } from "@/components/ui/spinner";

interface BatchTableProps {
  assetTypeAll: AssetType[];
  getTableData: (type: string, page?: number) => void;
  data: BatchData | undefined;
  loading: boolean;
  error: any;
  Status: StatusMap;
}

type ReviewState = boolean | null;


export default function BatchTable({
  assetTypeAll,
  getTableData,
  data,
  loading,
  error,
  Status,
}: BatchTableProps) {
  const { t } = useTranslation();
  const [opened, setOpened] = useState(false);
  const [currentBatchId, setCurrentBatchId] = useState<string | undefined>();
  const [value, setValue] = useState<string[]>([]); // For CollectMultiselectFilter
  const [search, setSearch] = useState("");
  const [isLoadingDownload, setIsLoadingDownload] = useState<{
    [key: number]: boolean;
  }>({});

  const [currentPage, setCurrentPage] = useState(data?.pagination?.page || 1);

  useEffect(() => {
    if (!data?.datasets) {
      getTableData("batch");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setCurrentPage(data?.pagination?.page || 1);
  }, [data?.pagination?.page]);

  const rowsPerPage = data?.pagination?.per_page || 10;
  const totalPages = data?.pagination?.total
    ? Math.ceil(data.pagination.total / rowsPerPage)
    : 1;

  const currentData = useMemo(() => {
    return Array.isArray(data?.datasets) ? data.datasets : [];
  }, [data]);

  const sortedData = useMemo(() => {
    let filtered: BatchDataSet[] = [...currentData];

    if (value.length > 0) {
        if (value[0] === "Pending") {
            filtered = filtered.filter((item) => item.reviewState === null);
        } else if (value[0] === "Accepted") {
            filtered = filtered.filter((item) => item.reviewState === true);
        } else if (value[0] === "Rejected") {
            filtered = filtered.filter((item) => item.reviewState === false);
        }
    }


    if (search) {
      filtered = filtered.filter((data) =>
        data.items.some(
          (item: Record<string, any>) =>
            item?.companyAsset?.assetName
              .toLowerCase()
              .includes(search.toLowerCase()) ||
            item.reportingYear.toString().includes(search)
        )
      );
    }

    return filtered;
  }, [value, search, currentData]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  const handleDownload = async (evidenceFile: Record<string, string>, index: number) => {
    const fileName = Object.keys(evidenceFile)[0];
    const fileid = Object.values(evidenceFile)[0];
    if (!fileid) {
      console.error("File ID is missing");
      return;
    }

    setIsLoadingDownload((prev) => ({ ...prev, [index]: true }));
    try {
      if (!process.env.NEXT_PUBLIC_DOCVAULT_API_URL) {
        const errMsg = 'NEXT_PUBLIC_DOCVAULT_API_URL environment variable is not configured';
        console.error(errMsg);
        toast.error('Download failed: document service is not configured. Please contact your administrator.');
        // ensure UI state is reset for this index
        setIsLoadingDownload((prev) => ({ ...prev, [index]: false }));
        return;
      }
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_DOCVAULT_API_URL}/api/v1/files/${fileid}/download`,
        {
          headers: {
            Authorization: `Bearer ${Cookies.get("level_user_token")}`,
            "Content-Type": "application/octet-stream",
            Accept: "application/octet-stream",
          },
          responseType: "blob",
        }
      );
      const blobUrl = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = blobUrl;
      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed", error);
    } finally {
      setIsLoadingDownload((prev) => ({ ...prev, [index]: false }));
    }
  };


  const rows = sortedData?.map((item, indx) => {
    let assetType: string | undefined;
    let asset: string | undefined;
    
    // Find details from the first item (assuming all items in a batch are similar)
    if (item.items.length > 0) {
      const firstItem = item.items[0];
      const assets = assetTypeAll.find(
        (asset) => asset.id === firstItem?.customFactor?.emissionSourceId
      );
      assetType = assets?.asset;
      asset = firstItem?.companyAsset?.assetName;
    }

    const evidence = item?.uploadFileLinks?.template;
    const evidenceKeys = evidence ? Object.keys(evidence) : [];
    const reviewStatus: Record<string, { text: string; className: string }> = {
      null: {
        text: "Pending",
        className: "bg-warning-muted/30 text-warning",
      },
      true: {
        text: "Accepted",
        className: "bg-success-muted/30 text-success",
      },
      false: {
        text: "Rejected",
        className: "bg-danger-muted/30 text-danger",
      },
      default: {
        text: "Not Found",
        className: "bg-info-muted/30 text-info",
      },
    };

    function getStatusClass(reviewState: ReviewState) {
      const key = reviewState === null ? "null" : reviewState === true ? "true" : "false";
      return reviewStatus[key] || reviewStatus.default;
    }

    const statusStyle = getStatusClass(item.reviewState);

    return (
      <TableRow
        key={`${item.id}-${indx}`}
        className="text-sm font-bold text-muted-foreground text-center dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]"
      >
        <TableCell>
          <div className="w-20 block mx-auto">
            <p>{item.uploadedDT?.split("T")[1]?.substring(0, 5) || "N/A"}</p>
          </div>
        </TableCell>
        <TableCell>
          <div className="w-32 block mx-auto">
            <p>{assetType || "N/A"}</p>
          </div>
        </TableCell>
        <TableCell>
          <div className="w-24 block mx-auto">
            <p>{asset || "N/A"}</p>
          </div>
        </TableCell>
        <TableCell className="flex justify-center">
          <div className="text-center">
            <Button
              className="bg-gray-300 hover:bg-gray-400 text-gray-700 hover:text-gray-800 rounded-full"
              onClick={() => {
                setOpened(true);
                setCurrentBatchId(item.id);
              }}
            >
              <GoDatabase className="me-2" /> View Data
            </Button>
          </div>
        </TableCell>
        <TableCell>
          <div className="block mx-auto">
            <p className={`py-2 px-10 rounded-2xl ${statusStyle.className}`}>
              {statusStyle.text}
            </p>
          </div>
        </TableCell>
        <TableCell>
          <div>
            <p className="w-full">
              {evidence && evidenceKeys.length > 0
                ? evidenceKeys.map((key, idx) => (
                    <Button
                      onClick={() => handleDownload(evidence, indx)}
                      key={idx}
                      variant="link"
                      disabled={isLoadingDownload[indx]}
                    >
                      {isLoadingDownload[indx] ? <Spinner /> : key}
                    </Button>
                  ))
                : "N/A"}
            </p>
          </div>
        </TableCell>
      </TableRow>
    );
  });

  const changePage = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    setCurrentPage(page);
    getTableData("batch", page);
  };

  const endData = Math.min(
    currentPage * rowsPerPage,
    data?.pagination?.total || 0
  );

  return (
    <>
      {!data || loading ? (
        <Spinner />
      ) : (
        <div className="bg-white dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] mt-7 p-1 rounded-lg overflow-hidden">
          <div className="p-2 mt-1 grid items-center xl:justify-between px-4 bg-white xl:grid-cols-3 rounded-t-lg w-full dark:bg-[var(--bg-elevated)]">
            <div className="xl:col-span-1 Manage-Uploaded-Record w-full flex justify-center xl:justify-start">
              <h1 className="font-bold text-lg text-black dark:text-white">
                {t("Recent upload batch input data")}
              </h1>
            </div>
            <div className="xl:col-span-2 grid items-center justify-center grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 sm:items-center w-full lg:gap-5">
              <div className="relative w-full col-span-2 SEARCH">
                <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  className="w-full pl-10 dark:bg-[var(--bg-inset)] dark:text-[var(--text-primary)] dark:border-[var(--border-default)]"
                  placeholder="Search by Topic Area..."
                  value={search}
                  onChange={handleSearchChange}
                />
              </div>
              <div className="Filter-Batch-collect md:col-span-1 m-3 bg-white hover:bg-white border-2 border-[var(--border-subtle)] rounded-lg shadow-sm md:ms-auto mx-auto w-full">
                <CollectMultiselectFilter
                  setValue={setValue}
                  value={value}
                  style="text-muted-foreground font-semibold w-full flex justify-center items-center cursor-pointer py-2 text-nowrap"
                />
              </div>
              <div className="md:col-span-1 Export-Records-Batch justify-center items-center p-2 rounded-lg shadow-sm w-full">
                <Button className="bg-primary/10 font-bold text-ld text-primary hover:bg-[var(--bg-brand-light)] rounded-lg w-full">
                  {t("Export")}
                  <AiOutlineExport className="ms-2" />
                </Button>
              </div>
            </div>
          </div>
          <>
            {(search && sortedData?.length === 0) ||
            (value.length > 0 && sortedData?.length === 0) ? (
              <h1 className="mt-5 text-center capitalize">
                Your Search was not Found
              </h1>
            ) : (
              <>
                <ScrollArea>
                  <Table
                    className="p-2 bg-white shadow-lg dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]"
                  >
                    <TableHeader className="border-b-2 border pb-6 bg-[var(--bg-inset)] dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] text-secondary-500 font-bold text-base text-center">
                      <TableRow>
                        <TableHead className="text-center">Timestamp</TableHead>
                        <TableHead className="text-center">
                          Assets Type
                        </TableHead>
                        <TableHead className="text-center">Assets</TableHead>
                        <TableHead className="text-center">
                          Uploaded Data
                        </TableHead>
                        <TableHead className="text-center STatus-Overview">
                          Status
                        </TableHead>
                        <TableHead className="text-center">
                          Evidence/Notes
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>{rows}</TableBody>
                  </Table>
                </ScrollArea>
                <div className="md:flex justify-between items-center mt-5 px-4">
                  {sortedData?.length > 0 && data?.pagination && (
                    <p className="text-sm text-black dark:text-white">
                      {t("showingData", {
                        start: (currentPage - 1) * rowsPerPage + 1,
                        end: endData,
                        total: data.pagination.total,
                      })}
                    </p>
                  )}
                  {sortedData?.length > 0 && totalPages > 1 && (
                    <Pagination>
                      <PaginationContent>
                        <PaginationItem>
                          <PaginationPrevious
                            onClick={() => changePage(currentPage - 1)}
                            aria-disabled={!data?.pagination?.has_prev}
                            className={!data?.pagination?.has_prev ? "pointer-events-none opacity-50" : undefined}
                          />
                        </PaginationItem>
                        <PaginationItem>
                          <PaginationLink isActive>
                            {currentPage}
                          </PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                          <PaginationNext
                            onClick={() => changePage(currentPage + 1)}
                            aria-disabled={!data?.pagination?.has_next}
                            className={!data?.pagination?.has_next ? "pointer-events-none opacity-50" : undefined}
                          />
                        </PaginationItem>
                      </PaginationContent>
                    </Pagination>
                  )}
                </div>
              </>
            )}
          </>
        </div>
      )}
      <BatchInputPopUp
        opened={opened}
        onClose={() => setOpened(false)}
        currentBatchId={currentBatchId}
        data={data?.datasets}
        assetTypeAll={assetTypeAll}
      />
    </>
  );
}

