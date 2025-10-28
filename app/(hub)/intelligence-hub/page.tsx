'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Analytics from "./_components/Analytics/Analytics";
import DigitalTwinView from "./_components/DigitalTwinView/DigitalTwinView";
import ESGIntelligence from "./_components/ESGIntelligence/ESGIntelligence";
import ExecutiveCommandCenter from "./_components/ExecutiveCommandCenter/ExecutiveCommandCenter";

export default function IntelligenceHubView() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("executive-command-center");

  useEffect(() => {
    const tabQuery = searchParams.get("tab");

    if (tabQuery === "1") {
      setActiveTab("executive-command-center");
    } else if (tabQuery === "2") {
      setActiveTab("esg-intelligence");
    } else if (tabQuery === "3") {
      setActiveTab("digital-twin");
    } else if (tabQuery === "4") {
      setActiveTab("Analytics");
    } else {
      setActiveTab("executive-command-center");
    }
  }, [searchParams]);

  return (
    <div className="px-5">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-white dark:bg-[#1E1E1E] border border-[#E8E7EA] dark:border-[#444444] p-2 gap-2 mb-6 h-auto rounded-lg">
          <TabsTrigger
            value="executive-command-center"
            className="text-base font-medium py-3 px-6 rounded-md border-l-4 data-[state=active]:border-l-[#3BA896] data-[state=active]:text-[#3BA896] data-[state=active]:bg-[#F0F9F7] data-[state=active]:dark:bg-[#2A3F3C] data-[state=inactive]:border-l-transparent data-[state=inactive]:text-[#5A5A5A] data-[state=inactive]:dark:text-[#FFFFFF] data-[state=inactive]:bg-white data-[state=inactive]:dark:bg-[#1E1E1E] justify-start"
          >
            Executive Command Center
          </TabsTrigger>

          <TabsTrigger
            value="esg-intelligence"
            className="text-base font-medium py-3 px-6 rounded-md border-l-4 data-[state=active]:border-l-[#3BA896] data-[state=active]:text-[#3BA896] data-[state=active]:bg-[#F0F9F7] data-[state=active]:dark:bg-[#2A3F3C] data-[state=inactive]:border-l-transparent data-[state=inactive]:text-[#5A5A5A] data-[state=inactive]:dark:text-[#FFFFFF] data-[state=inactive]:bg-white data-[state=inactive]:dark:bg-[#1E1E1E] justify-start"
          >
            ESG Intelligence
          </TabsTrigger>

          <TabsTrigger
            value="digital-twin"
            className="text-base font-medium py-3 px-6 rounded-md border-l-4 data-[state=active]:border-l-[#3BA896] data-[state=active]:text-[#3BA896] data-[state=active]:bg-[#F0F9F7] data-[state=active]:dark:bg-[#2A3F3C] data-[state=inactive]:border-l-transparent data-[state=inactive]:text-[#5A5A5A] data-[state=inactive]:dark:text-[#FFFFFF] data-[state=inactive]:bg-white data-[state=inactive]:dark:bg-[#1E1E1E] justify-start"
          >
            Digital twin
          </TabsTrigger>

          <TabsTrigger
            value="Analytics"
            className="text-base font-medium py-3 px-6 rounded-md border-l-4 data-[state=active]:border-l-[#3BA896] data-[state=active]:text-[#3BA896] data-[state=active]:bg-[#F0F9F7] data-[state=active]:dark:bg-[#2A3F3C] data-[state=inactive]:border-l-transparent data-[state=inactive]:text-[#5A5A5A] data-[state=inactive]:dark:text-[#FFFFFF] data-[state=inactive]:bg-white data-[state=inactive]:dark:bg-[#1E1E1E] justify-start"
          >
            Analytics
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

        <TabsContent value="Analytics" className="mt-6">
          <Analytics />
        </TabsContent>
      </Tabs>
    </div>
  );
}