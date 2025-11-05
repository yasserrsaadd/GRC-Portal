"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { AiOutlineExport } from "react-icons/ai";
import { CiSearch } from "react-icons/ci";

import Loading from "@/components/Loading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dataset, ManualTableProps } from "@/lib/types/collect.types";
import { formatTextFunction } from "@/lib/utils/formatText";
import axios from "axios";
import Cookies from "js-cookie";
import CollectMultiselectFilter from "./CollectMultiselectFilter";

// Validate required environment variable at module initialization
const DOCVAULT_BASE_URL = process.env.NEXT_PUBLIC_DOCVAULT_BASE_URL;
if (!DOCVAULT_BASE_URL) {
  console.error('NEXT_PUBLIC_DOCVAULT_BASE_URL environment variable is not defined');
}

export default function ManualTable({
  data,
  loading,
  Status,
  assetTypeAll,
  getTableData,
}: ManualTableProps) {
  const { t } = useTranslation();

  const [isLoadingDownload, setIsLoadingDownload] = useState<Record<number, boolean>>({});
  const [value, setValue] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [sortedData, setSortedData] = useState<Dataset[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(data?.pagination?.page || 1);

  const rowsPerPage = 10;
  const totalPages = Math.ceil((data?.pagination?.total || 0) / rowsPerPage);

  useEffect(() => {
    if (!data) getTableData("manual");
  }, [data]); // Remove getTableData from dependencies to prevent infinite loop

  const currentData = useMemo(() => {
    return Array.isArray(data?.datasets) ? data.datasets : [];
  }, [data]);
  // console.log(sortedData);
  const filterByStatus = useCallback((dataset: Dataset[]) => {
    switch (value[0]) {
      case "Pending":
        return dataset.filter((item) => item.reviewState === null);
      case "Accepted":
        return dataset.filter((item) => item.reviewState === true);
      case "Rejected":
        return dataset.filter((item) => item.reviewState === false);
      default:
        return dataset;
    }
  }, [value]);

  const filterBySearch = useCallback((dataset: Dataset[]) => {
    if (!search) return dataset;
    return dataset.filter((data) =>
      data.items.some((item) => {
        const activity = item.customFactor?.activity || {};
        const eFactors = item.customFactor?.eFactors || {};
        const uom = item.customFactor?.uom || {};
        const reportingYear = item.reportingYear?.toString() || "";

        return (
          item.companyAsset?.assetName?.toLowerCase().includes(search.toLowerCase()) ||
          Object.values(activity).some((v) => v?.toString().toLowerCase().includes(search.toLowerCase())) ||
          Object.values(eFactors).some((v) => v?.toString().toLowerCase().includes(search.toLowerCase())) ||
          Object.values(uom).some((v) => v?.toString().toLowerCase().includes(search.toLowerCase())) ||
          reportingYear.includes(search)
        );
      })
    );
  }, [search]);

  useEffect(() => {
    let filtered = filterByStatus(currentData);
    filtered = filterBySearch(filtered);
    setSortedData(filtered);
  }, [value, search, currentData, filterByStatus, filterBySearch]);

  const handleSearchChange = (value: string) => setSearch(value);

  // console.log(sortedData);

  const handleDownload = async (evidenceFile: Record<string, string>, index: number) => {
    const fileName = Object.keys(evidenceFile)[0];
    const fileid = Object.values(evidenceFile)[0];
    setIsLoadingDownload((prev) => ({ ...prev, [index]: true }));
    try {
      const response = await axios.get(
        `${DOCVAULT_BASE_URL}/api/v1/files/${fileid}/download`,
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
  const rows = sortedData?.map((item, index) => {
    let assetType,
      fromDate,
      toDate,
      assetName,
      activity,
      eFactors,
      uom,
      quantity,
      reportingYear;
    const evidence = item?.uploadFileLinks?.evidence;
    const evidenceKey = evidence !== undefined ?  Object.keys(evidence) : [];
    const del = (e: React.MouseEvent<HTMLElement>) => {
      (e.target as HTMLElement).closest("tr")?.remove();    
    };
    item.items.forEach((items: any) => {
      const assets = assetTypeAll.find(
        (asset) => asset.id === items?.customFactor?.emissionSourceId
      );
      assetType = assets?.asset;
      fromDate = items.fromDate;
      toDate = items.toDate;
      assetName = items?.companyAsset?.assetName;
      activity = items?.customFactor?.activity;
      eFactors = items?.customFactor?.eFactors;
      uom = items?.customFactor?.uom;
      quantity = items?.quantity;
      reportingYear = items?.reportingYear;
    });

    const evidenceFile = item.uploadFileLinks?.evidence || {};
return (
      <TableRow
        key={index}
        className="text-sm font-bold text-muted text-left dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] text-wrap"
      >
        <TableCell>
          <div className="w-20 block mx-auto">
            <p className="">
              {item.uploadedDT?.split("T")[1]?.substring(0, 5)}
            </p>
          </div>
        </TableCell>
        <TableCell>
          <div className="w-20 block mx-auto">
            <p className="">{fromDate}</p>
          </div>
        </TableCell>
        <TableCell>
          <div className="w-20 block mx-auto">
            <p className="">{toDate}</p>
          </div>
        </TableCell>
        <TableCell>
          <div className="w-32 block mx-auto">
            <p className="text-wrap">{assetType}</p>
          </div>
        </TableCell>
        <TableCell>
          <div className="w-24 block mx-auto">
            <p className="">{assetName}</p>
          </div>
        </TableCell>
        <TableCell>
          <div className="block mx-auto min-w-36 text-nowrap">
            {activity &&
              Object.entries(activity).map(([key, value]: [string, any], idx) => (
                <p className="mt-2" key={idx}>
                  {formatTextFunction(key)}: {value}
                </p>
              ))}
          </div>
        </TableCell>
        <TableCell>
          <div className="block mx-auto min-w-36 text-nowrap">
            {/* <p className="">{eFactors}</p> */}
            {eFactors &&
              Object.entries(eFactors).map(([key, value]: [string, any], idx) => (
                <p className="mt-2" key={idx}>
                  {formatTextFunction(key)}: {value}
                </p>
              ))}
          </div>
        </TableCell>
        <TableCell>
          <div className="block mx-auto text-nowrap min-w-36">
            {/* <p className="">{uom}</p> */}
            {uom &&
              Object.entries(uom).map(([key, value]: [string, any], idx) => (
                <p className="mt-2" key={idx}>
                  {formatTextFunction(key)}: {value}
                </p>
              ))}
          </div>
        </TableCell>
        <TableCell>
          <div className="block mx-auto min-w-36 text-nowrap">
            {/* <p className="">{quantity}</p> */}
            {quantity &&
              Object.entries(quantity).map(([key, value]: [string, any], idx) => (
                <p className="mt-2" key={idx}>
                  {formatTextFunction(key)}: {value}
                </p>
              ))}
          </div>
        </TableCell>
        <TableCell>
          <div className="w-24 block mx-auto">
            <p className="">{reportingYear}</p>
          </div>
        </TableCell>
        <TableCell>
          <div className=" block mx-auto">
            <p
              className={`py-2 px-10 rounded-2xl`}
              style={{
                backgroundColor:
                  item.reviewState === null
                    ? Status.Pending.bg
                    : item.reviewState === true
                      ? Status.Accepted.bg
                      : item.reviewState === false
                        ? Status.Rejected.bg
                        : "",
                color:
                  item.reviewState === null
                    ? Status.Pending.text
                    : item.reviewState === true
                      ? Status.Accepted.text
                      : item.reviewState === false
                        ? Status.Rejected.text
                        : "",
              }}
            >
              {item.reviewState === null
                ? "Pending"
                : item.reviewState === true
                  ? "Accepted"
                  : item.reviewState === false
                    ? "Rejected"
                    : "Not Found"}
            </p>
          </div>
        </TableCell>
        <TableCell>
          <div className="">
            <p className="w-full">
              {/* {JSON.stringify(evidenceFile) } */}
              {evidenceKey && evidenceKey?.map((item, idx) => (
                <Button
                  onClick={() => handleDownload(evidenceFile, index)}
                  key={idx}
                  variant="destructive"
                  disabled={isLoadingDownload[index]}
                >
                  <div className="flex ">
                    {isLoadingDownload[index] ? t("Loading...") : item}
                  </div>
                </Button>
              ))}
            </p>
          </div>
        </TableCell>
      </TableRow>
    );
  });
  // The code below was part of your original snippet but outside the .map() loop,
  // so it remains unchanged.
  const changePage = (page: number) => {
    setCurrentPage(page);
    getTableData("manual", page);
  };

  return (
    <>
      {!data || loading ? (
        <Loading />
      ) : (
        <div className="bg-white mt-7 p-1 rounded-lg dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
          <div className="p-2 mt-1  grid items-center  xl:justify-between px-4 bg-white xl:grid-cols-3 rounded-t-lg w-full dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
            <div className="xl:col-span-1 w-full flex justify-center xl:justify-start Manage-Uploaded-Records">
              <h1 className="font-bold text-lg text-black dark:text-white ">
                {t("Recent upload manual input data")}
              </h1>
            </div>
            <div className="xl:col-span-2 grid items-center  justify-center grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 sm:items-center w-full lg:gap-5">
              <div className="relative w-full col-span-2 Search-manual-collect">
                <CiSearch className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                <Input
                  type="search"
                  placeholder="Search by Topic Area or Assessment Question"
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 dark:bg-[var(--bg-inset)] dark:text-[var(--text-primary)] dark:border-[var(--border-default)]"
                  // disabled
                />
              </div>
                {" "}
              <div className=" md:col-span-1 m-3 Filter-manual-collect bg-white hover:bg-white border-2 border-[var(--border-subtle)] rounded-lg shadow-sm md:ms-auto mx-auto w-full">
                <CollectMultiselectFilter
                  setValue={setValue}
                  value={value}
                  style={
                    "text-muted font-semibold  w-full flex justify-center items-center cursor-pointer py-2 text-nowrap"
                  }
                />
              </div>
              <div className="md:col-span-1 Export-Records  justify-center items-center  p-2 rounded-lg shadow-sm w-full">
                <Button className="bg-[var(--bg-brand-light)] dark:text-[var(--text-on-accent)] dark:bg-primary text-primary hover:bg-[var(--bg-brand-light)] hover:text-primary rounded-lg w-full">
                  {t("export")}
                  <AiOutlineExport className="ms-2" />
                </Button>
              </div>
            </div>
          </div>
          <>
            {(search && sortedData?.length === 0) ||
              (value.length && sortedData?.length === 0) ? (
              <h1 className="mt-5 text-center capitalize">
                Your Search is not Found
              </h1>
            ) : (
              <div className="w-full">
                <div className="w-full overflow-x-auto rounded-lg shadow-lg">
                  <Table className="p-2 bg-white dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] border-neutral-200">
                    <TableHeader className="border-b-2 pb-6 bg-[var(--bg-inset)] dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] text-secondary-500 font-bold text-base">
                      <TableRow className="text-sm font-bold text-muted text-left dark:text-[var(--text-primary)] border-none ">
                        <TableHead className="text-left">Timestamp</TableHead>
                        <TableHead className="text-left">From</TableHead>
                        <TableHead className="text-left">To</TableHead>
                        <TableHead className="text-left">Assets Type</TableHead>
                        <TableHead className="text-left">Assets</TableHead>
                        <TableHead className="text-left">Activity</TableHead>
                        <TableHead className="text-left">E-Factors</TableHead>
                        <TableHead className="text-left">UOM</TableHead>
                        <TableHead className="text-left">Quantity</TableHead>
                        <TableHead className="text-left text-nowrap">
                          Reporting Year
                        </TableHead>
                        <TableHead className="text-center text-nowrap Status-Overview">
                          Status
                        </TableHead>
                        <TableHead className="text-left">
                          Evidence/Notes
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>{rows}</TableBody>
                  </Table>
                </div>
                <div className="md:flex justify-between mt-5">
                    <Pagination
                      className={`flex justify-center mt-5 ${!sortedData?.length ? "hidden" : ""}`}
                    >
                      <PaginationContent>
                        <PaginationItem>
                          <PaginationPrevious
                            href="#" // Add href for <a> tag semantics
                            onClick={(e: React.MouseEvent) => {
                              e.preventDefault();
                              data?.pagination?.has_prev && changePage(currentPage - 1);
                            }}
                            // Apply visual disabling based on your logic
                            aria-disabled={!data?.pagination?.has_prev}
                            className={`rounded-none ${
                              !data?.pagination?.has_prev
                                ? "pointer-events-none opacity-50"
                                : "cursor-pointer"
                            }`}
                          />
                        </PaginationItem>
                        <PaginationItem>
                          <PaginationNext
                            href="#" // Add href for <a> tag semantics
                            onClick={(e: React.MouseEvent) => {
                              e.preventDefault();
                              data?.pagination?.has_next && changePage(currentPage + 1);
                            }}
                            // Apply visual disabling based on your logic
                            aria-disabled={!data?.pagination?.has_next}
                            className={`rounded-none ${
                              !data?.pagination?.has_next
                                ? "pointer-events-none opacity-50"
                                : "cursor-pointer"
                            }`}
                          />
                        </PaginationItem>
                      </PaginationContent>
                    </Pagination>

                </div>
              </div>
            )}
          </>
        </div>
      )}
    </>
  );
}
