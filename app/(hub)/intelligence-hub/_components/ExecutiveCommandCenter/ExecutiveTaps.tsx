'use client';

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { BiGridSmall } from "react-icons/bi";
import { MdInsertChart } from "react-icons/md";
import { SiAlternativeto } from "react-icons/si";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AIvsDataDashboards from "./AIvsDataDashboards/AIvsDataDashboards";
import NativeDashboards from "./NativeDashboards/NativeDashboards";
import PowerBIIntegration from "./PowerBIIntegration/PowerBIIntegration";


export default function ExecutiveTaps() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<string>("ai-vs-data-dashboards");

  useEffect(() => {
    const tabQuery = searchParams.get("tab");
    if (tabQuery === "1") {
      setActiveTab("ai-vs-data-dashboards");
    } else if(tabQuery === "2"){
      setActiveTab("native-dashboards");
    } else if(tabQuery === "3"){
      setActiveTab("power-bi-integration");
    }else{
     setActiveTab("ai-vs-data-dashboards");
    }
  }, [searchParams]);

  return (
    <div className="px-5">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="flex w-full bg-white p-0 gap-0 mb-6 h-auto border-0">
          <TabsTrigger
            value="ai-vs-data-dashboards"
            className="flex-1 text-md font-normal py-2 px-4 rounded-none bg-transparent border-0 data-[state=active]:text-[#359A9B] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=inactive]:text-[#666666] data-[state=inactive]:bg-transparent justify-start gap-2 border-r-2 border-[#359A9B] last:border-r-0"
          >
            <BiGridSmall style={{ width: "40px", height: "40px", fontSize: "30px", flexShrink: 0 }}/>
            <span>AI vs Data Dashboards</span>
          </TabsTrigger>
          <TabsTrigger
            value="native-dashboards"
            className="flex-1 text-sm font-normal py-2 px-4 rounded-none bg-transparent border-0 data-[state=active]:text-[#359A9B] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=inactive]:text-[#666666] data-[state=inactive]:bg-transparent justify-start gap-2 border-r-2 border-[#359A9B] last:border-r-0"
          >
            <SiAlternativeto style={{ width: "20px", height: "20px", fontSize: "30px", flexShrink: 0 }}/>
            <span>Native Dashboards</span>
          </TabsTrigger>
          <TabsTrigger
            value="power-bi-integration"
            className="flex-1 text-md font-normal py-2 px-4 rounded-none bg-transparent border-0 data-[state=active]:text-[#359A9B] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=inactive]:text-[#666666] data-[state=inactive]:bg-transparent justify-start gap-2"
          >
           <MdInsertChart style={{ width: "20px", height: "20px", fontSize: "30px", flexShrink: 0 }} />
            <span>Power BI Integration</span>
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