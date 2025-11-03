'use client';
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ESGCommandCenter from "./ESGCommandCenter";
import GRCCommandCenter from "./GRCCommandCenter";

export default function PowerBIIntegration() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<string>("ESG-Command-Center");

  useEffect(() => {
    const tabQuery = searchParams.get("tab");
    if (tabQuery === "1") {
      setActiveTab("ESG-Command-Center");
    } else {
      setActiveTab("GRC-Command-Center");
    }
  }, [searchParams]);

  return (
    <div className="px-5 ">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full ">
        <TabsList className="flex w-full bg-white p-0 gap-0 mb-6 h-auto border-0 border-b border-b-[#E0E0E0]">
          <TabsTrigger
            value="ESG-Command-Center"
            className="flex-1 text-md py-3 px-4 rounded-none bg-transparent border-0 data-[state=active]:text-[#359A9B] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-b-[#359A9B] data-[state=inactive]:text-[#666666] data-[state=inactive]:bg-transparent data-[state=inactive]:border-b-0 justify-center relative -mb-[1px]"
          >
            ESG Command Center  
          </TabsTrigger>
          <TabsTrigger
            value="GRC-Command-Center"
            className="flex-1 text-md  py-3 px-4 rounded-none bg-transparent border-0 data-[state=active]:text-[#359A9B] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-b-[#359A9B] data-[state=inactive]:text-[#666666] data-[state=inactive]:bg-transparent data-[state=inactive]:border-b-0 justify-center relative -mb-[1px]"
          >
           GRC Command Center
          </TabsTrigger>
        </TabsList>

        <TabsContent value="ESG-Command-Center" className="mt-6">
          <ESGCommandCenter />
        </TabsContent>

        <TabsContent value="GRC-Command-Center" className="mt-6">
          <GRCCommandCenter />
        </TabsContent>
      </Tabs>
    </div>
  );
}