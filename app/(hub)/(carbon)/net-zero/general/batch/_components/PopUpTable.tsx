"use client";

import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { CiSearch } from "react-icons/ci";

// Shadcn UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AssetType, BatchDataSet, StatusMap } from "@/lib/types/collect.types";
import { formateTextFunction } from "@/lib/utils/formatText";

// Shared Types

interface PopUpTableProps {
  data: BatchDataSet[] | undefined | false; // Can be false from filter
  Status: StatusMap;
  assetTypeAll: AssetType[];
}

export default function PopUpTable({
  data,
  Status,
  assetTypeAll,
}: PopUpTableProps) {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const [sortedData, setSortedData] = useState(data || undefined);

  useEffect(() => {
    setSortedData(data || undefined);
  }, [data]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearch(value);

    if (value === "") {
      setSortedData(data || undefined);
      return;
    }

    if (!data || !Array.isArray(data)) {
        setSortedData(undefined);
        return;
    };

    const filteredData = data.filter((dataset) =>
      dataset.items.some(
        (item) =>
          item.companyAsset.assetName
            .toLowerCase()
            .includes(value.toLowerCase()) ||
          Object.values(item.customFactor.activity)
            .join(" ")
            .toLowerCase()
            .includes(value.toLowerCase()) ||
          Object.values(item.customFactor.eFactors)
            .join(" ")
            .toLowerCase()
            .includes(value.toLowerCase()) ||
          Object.values(item.customFactor.uom)
            .join(" ")
            .toLowerCase()
            .includes(value.toLowerCase()) ||
          item.reportingYear.toString().includes(value)
      )
    );

    setSortedData(filteredData);
  };

  const getStatusClass = (reviewState: boolean | null) => {
    if (reviewState === true) return Status.Accepted;
    if (reviewState === false) return Status.Rejected;
    return Status.Pending;
  };

  const rows = sortedData && Array.isArray(sortedData) ? sortedData.map((item) =>
    item.items.map((items, idx) => {
      const assets = assetTypeAll.find(
        (asset) => asset.id === items?.customFactor?.emissionSourceId
      );
      const assetType = assets?.asset;
      const evidence = item?.uploadFileLinks?.template;
      const evidenceKeys = evidence ? Object.keys(evidence) : [];
      const statusStyle = getStatusClass(item.reviewState);

      return (
        <TableRow
          key={`${item.id}-${idx}`}
          className="text-sm font-bold text-[#626364] text-center dark:text-gray-300"
        >
          <TableCell>
            <div className="w-20 block mx-auto">
              <p>{item.uploadedDT?.split("T")[1]?.substring(0, 5) || "N/A"}</p>
            </div>
          </TableCell>
          <TableCell>
            <div className="w-20 block mx-auto">
              <p>{items.fromDate?.split(" ")[0] || "N/A"}</p>
            </div>
          </TableCell>
          <TableCell>
            <div className="w-20 block mx-auto">
              <p>{items.toDate?.split(" ")[0] || "N/A"}</p>
            </div>
          </TableCell>
          <TableCell>
            <div className="w-32 block mx-auto">
              <p>{assetType || "N/A"}</p>
            </div>
          </TableCell>
          <TableCell>
            <div className="w-24 block mx-auto">
              <p>{items?.companyAsset?.assetName || "N/A"}</p>
            </div>
          </TableCell>
          <TableCell>
            <div className="block mx-auto min-w-36">
              {items?.customFactor?.activity &&
                Object.entries(items.customFactor.activity).map(
                  ([key, value]) => (
                    <p key={key} className="mt-2">
                      {formateTextFunction(key)}: {String(value)}
                    </p>
                  )
                )}
            </div>
          </TableCell>
          <TableCell>
            <div className="block mx-auto min-w-36">
              {items?.customFactor?.eFactors &&
                Object.entries(items.customFactor.eFactors).map(
                  ([key, value]) => (
                    <p key={key} className="mt-2">
                      {formateTextFunction(key)}: {String(value)}
                    </p>
                  )
                )}
            </div>
          </TableCell>
          <TableCell>
            <div className="block mx-auto text-nowrap min-w-36">
              {items?.customFactor?.uom &&
                Object.entries(items.customFactor.uom).map(([key, value]) => (
                  <p key={key} className="mt-2">
                    {formateTextFunction(key)}: {String(value)}
                  </p>
                ))}
            </div>
          </TableCell>
          <TableCell>
            <div className="block mx-auto min-w-36">
              {items?.quantity &&
                Object.entries(items.quantity).map(([key, value]) => (
                  <p key={key} className="mt-2">
                    {formateTextFunction(key)}: {String(value)}
                  </p>
                ))}
            </div>
          </TableCell>
          <TableCell>
            <div className="w-24 block mx-auto">
              <p>{items?.reportingYear || "N/A"}</p>
            </div>
          </TableCell>
          <TableCell>
            <div className="block mx-auto">
              <p
                className="py-2 px-10 rounded-2xl"
                style={{
                  backgroundColor: statusStyle.bg,
                  color: statusStyle.text,
                }}
              >
                {item.reviewState === null
                  ? "Pending"
                  : item.reviewState === true
                  ? "Accepted"
                  : "Rejected"}
              </p>
            </div>
          </TableCell>
          <TableCell>
            <div className="w-full">
              {evidence && evidenceKeys.length > 0
                ? evidenceKeys.map((key, idx) => (
                    <Button
                      key={idx}
                      variant="link"
                      asChild
                      className="text-blue-600"
                    >
                      <a
                        href={evidence?.[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {key}
                      </a>
                    </Button>
                  ))
                : "N/A"}
            </div>
          </TableCell>
        </TableRow>
      );
    })
  ) : null;

  return (
    <div className="mt-7 dark:bg-[#282828] dark:text-white">
      <div className="p-2 my-1 shadow-lg grid items-center xl:justify-between px-4 bg-white dark:bg-[#282828] xl:grid-cols-3 rounded-lg w-full">
        <div className="xl:col-span-1 w-full flex justify-center xl:justify-start"></div>
        <div className="xl:col-span-2 grid items-start justify-center grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 sm:items-center w-full lg:gap-5">
          <div className="md:col-span-1 hidden xl:flex justify-center items-center m-3 p-2 rounded-lg shadow-sm ms-auto"></div>

          <div className="md:col-span-1 m-3 bg-[#EBEBEB] rounded-lg shadow-sm md:ms-auto mx-auto w-full">
            {/* <CollectMultiselectFilter setValue={setValue} value={value} /> */}
          </div>

          <div className="relative w-full col-span-2">
            <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              className="w-full pl-10 dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700"
              placeholder="Search by Topic Area or Assessment Question"
              value={search}
              onChange={handleSearchChange}
            />
          </div>
        </div>
      </div>
      <>
        {search && (!sortedData || sortedData.length === 0) ? (
          <h1 className="mt-5 text-center capitalize">
            Your Search was not Found
          </h1>
        ) : (
          <>
            <ScrollArea className="w-full">
              <Table className="p-2 my-1 bg-white shadow-lg rounded-xl dark:bg-[#282828]">
                <TableHeader className="border-b-2 border pb-6 text-secondary-500 font-bold text-base text-center dark:bg-[#282828] dark:text-gray-400">
                  <TableRow>
                    <TableHead className="text-center">Timestamp</TableHead>
                    <TableHead className="text-center">From</TableHead>
                    <TableHead className="text-center">To</TableHead>
                    <TableHead className="text-center">Assets Type</TableHead>
                    <TableHead className="text-center">Assets</TableHead>
                    <TableHead className="text-center">Activity</TableHead>
                    <TableHead className="text-center">E-Factors</TableHead>
                    <TableHead className="text-center">UOM</TableHead>
                    <TableHead className="text-center">Quantity</TableHead>
                    <TableHead className="text-center text-nowrap">
                      Reporting Year
                    </TableHead>
                    <TableHead className="text-center text-nowrap">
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
          </>
        )}
      </>
    </div>
  );
}

