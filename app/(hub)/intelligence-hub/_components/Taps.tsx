
'use client';

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { IoMdHome } from "react-icons/io";

import ExecutiveCommandCenter from "./ExecutiveCommandCenter/ExecutiveCommandCenter";
import ESGIntelligence from "./ESGIntelligence/ESGIntelligence";
import DigitalTwinView from "./DigitalTwinView/DigitalTwinView";
import TabsLayout from "@/app/(hub)/grc/integrated-risk/_components/TabsLayout";
const Layout = TabsLayout as unknown as any;

interface BreadcrumbItem {
  title: React.ReactNode;
  href: string;
}

export default function IntelligenceHubView() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<string>("ESG Intelligence");

  useEffect(() => {
    const tabQuery = searchParams.get("tab");
    if (tabQuery === "1") {
      setActiveTab("Executive Command Center");
    } else {
      setActiveTab("ESG Intelligence");
    }
  }, [searchParams]);

  const breadcrumbItems: BreadcrumbItem[] = [
    { title: <IoMdHome size={20} />, href: "/get-started" },
    { title: "Intelligence Hub", href: "#" },
  ];

  const tabs = [
    { id: "Executive Command Center", label: "Executive Command Center" },
    { id: "ESG Intelligence", label: "ESG Intelligence" },
    { id: "Digital Twin", label: "Digital Twin" },
  ];
  return (
    <
     
    >
      <div className="px-5">
      
        <div className="grid md:grid-cols-3 bg-[#FFFFFF] dark:bg-[#1E1E1E] border dark:border-[#444444] border-[#E8E7EA] p-2 gap-2 mb-6 rounded-lg">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative text-lg font-semibold py-3 px-6 transition-all rounded-lg ${
                activeTab === tab.id
                  ? "bg-primary text-white shadow-md"
                  : "text-[#5A5A5A] dark:text-[#FFFFFF] bg-[#FFFFFF] dark:bg-[#444444] border border-[#E8E7EA] hover:bg-gray-50 dark:hover:bg-[#555555]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

      
        <div className="mt-6">
          {activeTab === "Executive Command Center" && <ExecutiveCommandCenter />}
          {activeTab === "ESG Intelligence" && <ESGIntelligence />}
          {activeTab === "Digital Twin" && <DigitalTwinView />}
        </div>
      </div>
    </>
  );
  
}