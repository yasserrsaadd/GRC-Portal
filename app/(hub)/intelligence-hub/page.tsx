'use client';

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DigitalTwinView from "./_components/DigitalTwinView/DigitalTwinView";
import ExecutiveCommandCenter from "./_components/ExecutiveCommandCenter/ExecutiveCommandCenter";
import InsightsReportPage from "../grc/scope3-insights/page";

export default function IntelligenceHubView() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("executive-command-center");

  useEffect(() => {
    const tabQuery = searchParams.get("tab");

    if (tabQuery === "1") {
      setActiveTab("executive-command-center");
    } else if (tabQuery === "2") {
      setActiveTab("digital-twin");
    } else if (tabQuery === "3") {
      setActiveTab("scope3insights");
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
            value="digital-twin"
            className="text-base font-medium py-3 px-6 rounded-md border-l-4 data-[state=active]:border-l-[#3BA896] data-[state=active]:text-[#3BA896] data-[state=active]:bg-[#F0F9F7] data-[state=active]:dark:bg-[#2A3F3C] data-[state=inactive]:border-l-transparent data-[state=inactive]:text-[#5A5A5A] data-[state=inactive]:dark:text-[#FFFFFF] data-[state=inactive]:bg-white data-[state=inactive]:dark:bg-[#1E1E1E] justify-start"
          >
            Digital twin
          </TabsTrigger>

          <TabsTrigger
            value="scope3insights"
            className="text-base font-medium py-3 px-6 rounded-md border-l-4 data-[state=active]:border-l-[#3BA896] data-[state=active]:text-[#3BA896] data-[state=active]:bg-[#F0F9F7] data-[state=active]:dark:bg-[#2A3F3C] data-[state=inactive]:border-l-transparent data-[state=inactive]:text-[#5A5A5A] data-[state=inactive]:dark:text-[#FFFFFF] data-[state=inactive]:bg-white data-[state=inactive]:dark:bg-[#1E1E1E] justify-start"
          >
            Scope 3 Insights
          </TabsTrigger>
        </TabsList>

        <TabsContent value="executive-command-center" className="mt-6">
          <ExecutiveCommandCenter />
        </TabsContent>

        <TabsContent value="digital-twin" className="mt-6">
          <DigitalTwinView />
        </TabsContent>

        <TabsContent value="scope3insights" className="mt-6">
          <InsightsReportPage />
        </TabsContent>
      </Tabs>
    </div>
  );
}