"use client";

import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import type React from "react";

export interface dataValidationTab {
  id: string;
  title: string;
  path: string;
}

export const dataValidationTabs: dataValidationTab[] = [
  {
    id: "general-data-quality",
    title: "General Data Quality",
    path: "/data-foundation/data-validation/general-data-quality",
  },
  {
    id: "general-anomalies",
    title: "General Anomalies",
    path: "/data-foundation/data-validation/general-anomalies",
  },
  
];

interface TabsNavigationProps {
  activeTab: string;
  onTabChange?: (tabId: string) => void;
}

const DataValidationTabsNavigation: React.FC<TabsNavigationProps> = ({ activeTab, onTabChange }) => {
  const router = useRouter();

  const handleTabClick = (tabId: string) => {
    if (onTabChange) {
      onTabChange(tabId);
    } else {
      const tab = dataValidationTabs.find(t => t.id === tabId);
      if (tab) {
        router.push(tab.path);
      }
    }
  };

  return (
    <div className="w-full">
      <div
        className="flex w-full bg-background justify-around border-[#E8E7EA] dark:border-background p-2 border-2 rounded-2xl items-center h-auto gap-2"
        role="tablist"
        aria-label="Data Validation Tabs"
      >
        {dataValidationTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleTabClick(tab.id);
              }
            }}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`tabpanel-${tab.id}`}
            className={cn(
              "text-lg w-full font-medium px-6 py-3 whitespace-nowrap transition-colors duration-200 rounded-lg",
              activeTab === tab.id
                ? "border-l-6 border-t-0 border-r-0 border-b-0 border-[#07838F] bg-[#E6F2F4] text-[#07838F] dark:bg-[#07838F]/10"
                : "text-[#5a5a5a] dark:text-[#d3d3d3]"
            )}
          >
            {tab.title}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DataValidationTabsNavigation;
