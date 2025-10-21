
'use client';

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { IoMdHome } from "react-icons/io";
import NativeDashboards from "./NativeDashboards";
import AIvsDataDashboards from "./PowerBIIntegration/AIvsDataDashboards";
import PowerBIIntegration from "./PowerBIIntegration/PowerBIIntegration";

interface BreadcrumbItem {
  title: React.ReactNode;
  href: string;
}

export default function ExecutiveTaps() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<string>("Native Dashboards");

  useEffect(() => {
    const tabQuery = searchParams.get("tab");
    if (tabQuery === "1") {
      setActiveTab("AI vs Data Dashboards");
    } else {
      setActiveTab("Native Dashboards");
    }
  }, [searchParams]);

  const breadcrumbItems: BreadcrumbItem[] = [
    { title: <IoMdHome size={20} />, href: "/get-started" },
    { title: "Intelligence Hub", href: "#" },
  ];

  const tabs = [
    { id: "AI vs Data Dashboards", label: "AI vs Data Dashboards" },
    { id: "Native Dashboards", label: "Native Dashboards" },
    { id: "Power BI Integration", label: "Power BI Integration" },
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
              className={`relative text-lg font-semibold py-3 px-6 transition-all rounded-lg ${activeTab === tab.id
                  ? "bg-primary text-white shadow-md"
                  : "text-[#5A5A5A] dark:text-[#FFFFFF] bg-[#FFFFFF] dark:bg-[#444444] border border-[#E8E7EA] hover:bg-gray-50 dark:hover:bg-[#555555]"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>


        <div className="mt-6">
          {activeTab === "AI vs Data Dashboards" && <AIvsDataDashboards />}
          {activeTab === "Native Dashboards" && <NativeDashboards />}
          {activeTab === "Power BI Integration" && <PowerBIIntegration />}
        </div>
      </div>
    </>
  );

}