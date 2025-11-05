"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNetZeroStore } from "@/lib/stores/netZeroStore";
import type {
  StatusMap
} from "@/lib/types/collect.types";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import AIDataDrivenTab from "./ai-data-driven/_components/AIDataDrivenTab";
import BatchInputsTab from "./batch/_components/BatchInputsTab";
import ManualInputsTab from "./manuals/_components/ManualInputsTap";
import TransportationAndDestribution from "./TransportationAndDestribution/page";


export default function CollectView() {
  const searchParams = useSearchParams();
  const target = searchParams.get('target') || undefined;
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<string | null>(target ? target : "manual-input");

  // Use Zustand store
  const {
    // State
    assetTypes,
    assetTypeDrop,
    companyAssets,
    manualRecords,
    batchRecords,
    itemSpecificities,
    isLoadingAssetTypes,
    isLoadingAssets,
    isLoadingRecords,
    isLoadingSpecificities,
    error,

    // Actions
    fetchAssetTypes,
    fetchCompanyAssets,
    fetchDepartments,
    fetchItemSpecificities,
    fetchManualRecords,
    fetchBatchRecords,
    clearError,
  } = useNetZeroStore();

  const Status: StatusMap = {
    key: {
      bg: "",
      text: "",
    },
    Pending: {
      bg: "var(--bg-warning-soft)",
      text: "var(--warning-600)",
    },
    Accepted: {
      bg: "var(--bg-success-soft)",
      text: "var(--success-600)",
    },
    Rejected: {
      bg: "var(--bg-destructive-soft)",
      text: "var(--destructive)",
    },
  };

  // Legacy function to maintain compatibility
  const handelAssetType = async () => {
    await fetchAssetTypes();
  };

  const getTableData = async (inputTypes: "manual" | "batch", page?: number) => {
    if (inputTypes === "manual") {
      await fetchManualRecords(page || 1);
    } else {
      await fetchBatchRecords(page || 1);
    }
  };

  // Initialize data on component mount
  useEffect(() => {
    fetchAssetTypes();
    fetchCompanyAssets();
    fetchDepartments();
    fetchItemSpecificities();
    fetchManualRecords();
  }, []); // Remove function dependencies to prevent infinite loop

  return (
    <div className="bg-[var(--bg-section)] font-inter dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
      <Tabs
        className=""
        defaultValue={activeTab || "manual-input"}
        onValueChange={setActiveTab} // Prop renamed from 'onChange'
      >
        <TabsList
          className="w-full gap-6 mb-6 block h-auto md:flex md:justify-around text-muted py-3 overflow-hidden bg-white dark:bg-[var(--bg-elevated)] border-none"
        >
          <TabsTrigger
            value="manual-input"
            className={`text-lg mx-auto Enter-records 
              ${activeTab == "manual-input"
                ? "text-primary font-bold rounded-none  border-b-primary dark:text-[var(--text-primary)]"
                : " border-none "
              } 
              py-3 font-semibold hover:bg-transparent hover:opacity-100 mx-4
              data-[state=active]:shadow-none data-[state=active]:bg-transparent`}
          >
            {t("Manual Inputs")} {" "}
          </TabsTrigger>

          <TabsTrigger
            value="batch-input"
            className={`text-lg mx-auto ${activeTab == "batch-input"
                ? "text-primary font-bold rounded-none border-b-primary"
                : " border-none"
              } 
            py-3 font-semibold hover:bg-transparent hover:opacity-100 mx-4
            data-[state=active]:shadow-none data-[state=active]:bg-transparent`} // Added to override default shadcn active styles
          >
            {t("Batch Inputs")} {" "}
          </TabsTrigger>

          <TabsTrigger
            value="AIDataDriven"
            className={`text-lg mx-auto bg-gray-300 
              ${activeTab == "AIDataDriven"
                ? "bg-gradient-to-r font-bold from-[var(--warning-50)] via-[var(--blue-50)] to-[var(--success-50)] text-[var(--text-primary)]"
                : "border-none"
              } font-semibold rounded-lg hover:bg-gray-300 hover:opacity-100 border-none mx-4
              data-[state=active]:shadow-none`} // Added to override default shadcn active styles
          >
            <p>
              {t("AI Data-Driven")}{" "}
              {activeTab == "AIDataDriven" && (
                <span className="text-[7px] text ml-1 bg-[var(--warning-600)] p-1 rounded-full text-[var(--text-on-accent)]">
                  Setup Required
                </span>
              )}
            </p>
          </TabsTrigger>

          <TabsTrigger
            value="Transportation-and-distribution"
            className={`text-lg mx-auto
              ${activeTab == "Transportation-and-distribution"
                ? "text-primary font-bold rounded-none border-b-primary"
                : " border-none"
              } 
              py-3 font-semibold hover:bg-transparent hover:opacity-100 mx-4
              data-[state=active]:shadow-none data-[state=active]:bg-transparent`} // Added to override default shadcn active styles
          >
            {t("Transportation and Distribution")}{" "}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="manual-input">
          <ManualInputsTab
            AssetsError={error || undefined}
            error={error || undefined}
            assetTypeAll={assetTypes}
            assetTypeDrop={assetTypeDrop}
            handelAssetType={handelAssetType}
            loading={isLoadingAssetTypes || isLoadingAssets}
            getTableData={getTableData}
            loadingTable={isLoadingRecords}
            data={manualRecords || undefined}
            Status={Status}
            allItemSpecificities={itemSpecificities || undefined}
          />
        </TabsContent>

        <TabsContent value="batch-input">
          <BatchInputsTab
            assetTypeAll={assetTypes}
            handelAssetType={handelAssetType}
            data={(batchRecords as any) || undefined}
            getTableData={getTableData as (type: string, page?: number) => void}
            error={error || undefined}
            loadingApprove={isLoadingRecords}
            Status={Status}
            activeTab={activeTab || ""}
            allItemSpecificities={itemSpecificities || undefined}
          />
        </TabsContent>

        <TabsContent value="AIDataDriven">
          <AIDataDrivenTab activeTab={activeTab || ""} />
        </TabsContent>

        <TabsContent value="Transportation-and-distribution">
          <TransportationAndDestribution />
        </TabsContent>
      </Tabs>
    </div>
  );
}