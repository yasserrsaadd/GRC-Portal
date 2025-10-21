
'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import NativeDashboards from "./NativeDashboards";
import AIvsDataDashboards from "./PowerBIIntegration/AIvsDataDashboards";
import PowerBIIntegration from "./PowerBIIntegration/PowerBIIntegration";

export default function ExecutiveTaps() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<string>("native-dashboards");

  useEffect(() => {
    const tabQuery = searchParams.get("tab");
    if (tabQuery === "1") {
      setActiveTab("ai-vs-data-dashboards");
    } else {
      setActiveTab("native-dashboards");
    }
  }, [searchParams]);

  return (
    <div className="px-5">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full md:grid-cols-3 bg-[#FFFFFF] dark:bg-[#1E1E1E] border dark:border-[#444444] border-[#E8E7EA] p-2 gap-2 mb-6 rounded-lg h-auto">
          <TabsTrigger
            value="ai-vs-data-dashboards"
            className="text-lg font-semibold py-3 px-6 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md data-[state=inactive]:text-[#5A5A5A] data-[state=inactive]:dark:text-[#FFFFFF] data-[state=inactive]:bg-[#FFFFFF] data-[state=inactive]:dark:bg-[#444444] data-[state=inactive]:border data-[state=inactive]:border-[#E8E7EA]"
          >
            AI vs Data Dashboards
          </TabsTrigger>
          <TabsTrigger
            value="native-dashboards"
            className="text-lg font-semibold py-3 px-6 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md data-[state=inactive]:text-[#5A5A5A] data-[state=inactive]:dark:text-[#FFFFFF] data-[state=inactive]:bg-[#FFFFFF] data-[state=inactive]:dark:bg-[#444444] data-[state=inactive]:border data-[state=inactive]:border-[#E8E7EA]"
          >
            Native Dashboards
          </TabsTrigger>
          <TabsTrigger
            value="power-bi-integration"
            className="text-lg font-semibold py-3 px-6 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md data-[state=inactive]:text-[#5A5A5A] data-[state=inactive]:dark:text-[#FFFFFF] data-[state=inactive]:bg-[#FFFFFF] data-[state=inactive]:dark:bg-[#444444] data-[state=inactive]:border data-[state=inactive]:border-[#E8E7EA]"
          >
            Power BI Integration
          </TabsTrigger>
        </TabsList>

        <TabsContent value="ai-vs-data-dashboards" className="mt-6">
          <AIvsDataDashboards />
        </TabsContent>

        <TabsContent value="native-dashboards" className="mt-6">
          <NativeDashboards />
        </TabsContent>

        <TabsContent value="power-bi-integration" className="mt-6">
          <PowerBIIntegration />
        </TabsContent>
      </Tabs>
    </div>
  );

}