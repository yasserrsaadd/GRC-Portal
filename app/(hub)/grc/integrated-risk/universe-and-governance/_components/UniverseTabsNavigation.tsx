"use client";

import { useRouter } from "next/navigation";
import type React from "react";
import { cn } from "@/lib/utils";

export interface UniverseTab {
  id: string;
  title: string;
  path: string;
}

export const universeTabs: UniverseTab[] = [
  {
    id: "taxonomy",
    title: "Risk Taxonomy",
    path: "/grc/integrated-risk/universe-and-governance/taxonomy",
  },
  {
    id: "audit-universe",
    title: "Audit Universe",
    path: "/grc/integrated-risk/universe-and-governance/audit-universe",
  },
  {
    id: "assessment",
    title: "Assessment Matrix",
    path: "/grc/integrated-risk/universe-and-governance/assessment",
  },
  {
    id: "roles",
    title: "Roles & Responsibilities",
    path: "/grc/integrated-risk/universe-and-governance/roles",
  },
  {
    id: "purpose",
    title: "Purpose & Charter",
    path: "/grc/integrated-risk/universe-and-governance/purpose",
  },
];

interface UniverseTabsNavigationProps {
  activeTab: string;
  onTabChange?: (tabId: string) => void;
}

const UniverseTabsNavigation: React.FC<UniverseTabsNavigationProps> = ({ activeTab, onTabChange }) => {
  const router = useRouter();

  const handleTabClick = (tabId: string) => {
    if (onTabChange) {
      onTabChange(tabId);
    } else {
      const tab = universeTabs.find(t => t.id === tabId);
      if (tab) {
        router.push(tab.path);
      }
    }
  };

  return (
    <div className="w-full">
      <div
        className="flex w-full justify-around border-[#E8E7EA] p-2 border-2 rounded-md items-center h-auto gap-2"
        role="tablist"
        aria-label="Universe and Governance Tabs"
      >
        {universeTabs.map((tab) => (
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
              "text-xl w-full font-medium px-6 py-3 whitespace-nowrap transition-colors duration-200 rounded-lg",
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

export default UniverseTabsNavigation;
