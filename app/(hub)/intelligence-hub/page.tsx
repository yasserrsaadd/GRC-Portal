'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import DigitalTwinView from "./_components/DigitalTwinView/DigitalTwinView";
import ESGIntelligence from "./_components/ESGIntelligence/ESGIntelligence";
import ExecutiveCommandCenter from "./_components/ExecutiveCommandCenter/ExecutiveCommandCenter";


export default function IntelligenceHubView() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<string>("esg-intelligence");

  useEffect(() => {
    const tabQuery = searchParams.get("tab");
    if (tabQuery === "1") {
      setActiveTab("executive-command-center");
    } else {
      setActiveTab("esg-intelligence");
    }
  }, [searchParams]);

  return (
    <div className="px-5">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full md:grid-cols-3 bg-[#FFFFFF] dark:bg-[#1E1E1E] border dark:border-[#444444] border-[#E8E7EA] p-2 gap-2 mb-6 rounded-lg h-auto">
          <TabsTrigger
            value="executive-command-center"
            className="text-lg font-semibold py-3 px-6 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md data-[state=inactive]:text-[#5A5A5A] data-[state=inactive]:dark:text-[#FFFFFF] data-[state=inactive]:bg-[#FFFFFF] data-[state=inactive]:dark:bg-[#444444] data-[state=inactive]:border data-[state=inactive]:border-[#E8E7EA]"
          >
            Executive Command Center
          </TabsTrigger>
          <TabsTrigger
            value="esg-intelligence"
            className="text-lg font-semibold py-3 px-6 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md data-[state=inactive]:text-[#5A5A5A] data-[state=inactive]:dark:text-[#FFFFFF] data-[state=inactive]:bg-[#FFFFFF] data-[state=inactive]:dark:bg-[#444444] data-[state=inactive]:border data-[state=inactive]:border-[#E8E7EA]"
          >
            ESG Intelligence
          </TabsTrigger>
          <TabsTrigger
            value="digital-twin"
            className="text-lg font-semibold py-3 px-6 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md data-[state=inactive]:text-[#5A5A5A] data-[state=inactive]:dark:text-[#FFFFFF] data-[state=inactive]:bg-[#FFFFFF] data-[state=inactive]:dark:bg-[#444444] data-[state=inactive]:border data-[state=inactive]:border-[#E8E7EA]"
          >
            Digital Twin
          </TabsTrigger>
        </TabsList>

        <TabsContent value="executive-command-center" className="mt-6">
          <ExecutiveCommandCenter />
        </TabsContent>

        <TabsContent value="esg-intelligence" className="mt-6">
          <ESGIntelligence />
        </TabsContent>

        <TabsContent value="digital-twin" className="mt-6">
          <DigitalTwinView />
        </TabsContent>
      </Tabs>
    </div>
  );
}