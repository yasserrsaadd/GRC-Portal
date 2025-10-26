"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNetZeroStore } from "@/lib/stores/netZeroStore";
import type {
    CollectViewProps,
    StatusMap
} from "@/lib/types/collect.types";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import ManualInputsTab from "./manuals/_components/ManualInputsTap";
import BatchInputsTab from "./batch/_components/BatchInputsTab";
import AIDataDrivenTab from "./ai-data-driven/_components/AIDataDrivenTab";
import TransportationAndDestribution from "./TransportationAndDestribution/page";


export default function CollectView({ target }: CollectViewProps) {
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
    Pending: {
      bg: "#ffeecd",
      text: "#FFAB07",
    },
    Accepted: {
      bg: "#ccf2d7",
      text: "#01BD36",
    },
    Rejected: {
      bg: "#eecccc",
      text: "#AB0202",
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
    <div className="bg-[#F7F4F4] font-inter dark:bg-[#282828] dark:text-white">
      <Tabs
        className=""
        defaultValue={activeTab || "manual-input"}
        onValueChange={setActiveTab} // Prop renamed from 'onChange'
      >
        <TabsList
          className="w-full gap-6 mb-6 block h-auto md:flex md:justify-around text-gray-500 py-3 overflow-hidden bg-white dark:bg-[#282828] border-none"
        >
          <TabsTrigger
            value="manual-input"
            className={`text-lg mx-auto Enter-records 
              ${
                activeTab == "manual-input"
                  ? "text-[#07838f] font-bold rounded-none  border-b-[#07838f] dark:text-white"
                  : " border-none "
              } 
              py-3 font-semibold hover:bg-transparent hover:opacity-100 mx-4
              data-[state=active]:shadow-none data-[state=active]:bg-transparent`}
          >
            {t("Manual Inputs")} {" "}
          </TabsTrigger>

          <TabsTrigger
            value="batch-input"
            className={`text-lg mx-auto ${
              activeTab == "batch-input"
                ? "text-[#07838f] font-bold rounded-none border-b-[#07838f]"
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
              ${
                activeTab == "AIDataDriven"
                  ? "bg-gradient-to-r font-bold from-[#FFF4D7] via-[#DADEFB] to-[#D8FFDC] text-[#2A3153]"
                  : "border-none"
              } font-semibold rounded-lg hover:bg-gray-300 hover:opacity-100 border-none mx-4
              data-[state=active]:shadow-none`} // Added to override default shadcn active styles
          >
            <p>
              {t("AI Data-Driven")}{" "}
              {activeTab == "AIDataDriven" && (
                <span className="text-[7px] text ml-1 bg-[#e09432] p-1 rounded-full text-white">
                  Setup Required
                </span>
              )}
            </p>
          </TabsTrigger>

          <TabsTrigger
            value="Transportation-and-distribution"
            className={`text-lg mx-auto
              ${
                activeTab == "Transportation-and-distribution"
                  ? "text-[#07838f] font-bold rounded-none border-b-[#07838f]"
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
            data={manualRecords}
            Status={Status}
            allItemSpecificities={itemSpecificities}
          />
        </TabsContent>

        <TabsContent value="batch-input">
          <BatchInputsTab
            assetTypeAll={assetTypes}
            handelAssetType={handelAssetType}
            data={batchRecords}
            getTableData={getTableData}
            error={error || undefined}
            loadingApprove={isLoadingRecords}
            Status={Status}
            activeTab={activeTab}
            allItemSpecificities={itemSpecificities}
          />
        </TabsContent>

        <TabsContent value="AIDataDriven">
            <AIDataDrivenTab activeTab={activeTab} />
        </TabsContent>

        <TabsContent value="Transportation-and-distribution">
          <TransportationAndDestribution />
        </TabsContent>
      </Tabs>
    </div>
  );
}