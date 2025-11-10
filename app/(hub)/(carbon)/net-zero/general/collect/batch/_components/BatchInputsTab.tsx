"use client";

import React, { useEffect } from "react";
import BatchTable from "./BatchTable";
import { AllItemSpecificities, AssetType, BatchData, StatusMap } from "@/lib/types/collect.types";
import UploadTemplate from "./uploadTemplate";
import DownloadTemplate from "./DownloadTemplate";


interface BatchInputsTabProps {
  activeTab: string;
  assetTypeAll: AssetType[] | undefined;
  handelAssetType: () => void;
  getTableData: (type: string, page?: number) => void;
  data: BatchData | undefined;
  loadingApprove: boolean;
  error: any;
  Status: StatusMap;
  allItemSpecificities: AllItemSpecificities | undefined;
}

export default function BatchInputsTab({
  activeTab,
  assetTypeAll,
  handelAssetType,
  getTableData,
  data,
  loadingApprove,
  error,
  Status,
  allItemSpecificities,
}: BatchInputsTabProps) {
  useEffect(() => {
    if (!assetTypeAll) {
      handelAssetType();
    }
  }, [assetTypeAll, handelAssetType]);

  // All driver.js logic remains commented out
  // ...

  return (
    <div className="">
      <div className="bg-white rounded-lg p-5 dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
        <DownloadTemplate />

        {/* Ensure allItemSpecificities and assetTypeAll are passed */}
        {allItemSpecificities && assetTypeAll ? (
          <UploadTemplate
            assetTypeAll={assetTypeAll}
            getTableData={getTableData}
            allItemSpecificities={allItemSpecificities}
          />
        ) : (
            // Optional: Show a loading state or placeholder
            <div>Loading required data...</div>
        )}
      </div>

      <div className="w-full dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
        {/* Ensure all required props are passed */}
        {assetTypeAll ? (
          <BatchTable
            assetTypeAll={assetTypeAll}
            data={data}
            error={error}
            getTableData={getTableData}
            loading={loadingApprove}
            Status={Status}
          />
        ) : (
             // Optional: Show a loading state or placeholder
            <div>Loading table...</div>
        )}
      </div>
    </div>
  );
}

