"use client";

import { cn } from "@/lib/utils";
import {
  ESGClipboardIcon,
  ESGDangerIcon,
  ESGReportingNoteSolidIcon,
  ESGShieldIcon,
  ESGStatusUpIcon,
  ESGTaskIcon,
} from "@/public/assets/icons";
import { useRouter } from "next/navigation";
import React from "react";

export interface Tab {
  id: string;
  title: string;
  icon: ({ active }: { active: boolean }) => React.JSX.Element;
  path: string;
}

export const tabs: Tab[] = [
  {
    id: "universe-and-governance",
    title: "Universe and Governance",
    icon: ESGDangerIcon,
    path: "/grc/integrated-risk/universe-and-governance",
  },
  {
    id: "iro-assessment",
    title: "IRO Identification & Assessment",
    icon: ESGTaskIcon,
    path: "/grc/integrated-risk/iro-assessment",
  },
  {
    id: "mitigation-strategies",
    title: "Mitigation Strategies",
    icon: ESGShieldIcon,
    path: "/grc/integrated-risk/mitigation-strategies"
  },
  {
    id: "audit",
    title: "Audit Management",
    icon: ESGClipboardIcon,
    path: "/grc/integrated-risk/audit",
  },
  {
    id: "analytics",
    title: "Analytics",
    icon: ESGStatusUpIcon,
    path: "/grc/integrated-risk/analytics"
  },
  {
    id: "reporting",
    title: "Reporting",
    icon: ESGReportingNoteSolidIcon,
    path: "/grc/integrated-risk/reporting"
  }
];

interface TabsNavigationProps {
  activeTab: string;
  onTabChange?: (tabId: string) => void;
}

const TabsNavigation: React.FC<TabsNavigationProps> = ({ activeTab, onTabChange }) => {
  const router = useRouter();

  const handleTabClick = (tabId: string) => {
    if (onTabChange) {
      onTabChange(tabId);
    } else {
      const tab = tabs.find(t => t.id === tabId);
      if (tab) {
        router.push(tab.path);
      }
    }
  };
  return (
    <div className="w-full">
      <div
        className="flex overflow-x-auto  gap-4 justify-center items-center"
        role="tablist"
        aria-label="Integrated Risk Management Tabs"
      >
        {tabs.map((tab, index) => (
          <React.Fragment key={tab.id}>
            <button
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
                "flex items-center gap-3 px-4 sm:px-6 py-4 whitespace-nowrap transition-all duration-200 hover:bg-[#F3F4F6] dark:hover:bg-gray-800 hover:rounded-lg min-w-fit ",
                activeTab === tab.id
                  ? "text-[#07838f]"
                  : "border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              )}
            >
              <div className="flex items-center justify-center w-5 h-5 flex-shrink-0">
                {tab.icon({ active: activeTab === tab.id })}
              </div>
              <span className="font-medium text-sm sm:text-base">{tab.title}</span>
            </button>
            {index < tabs.length - 1 && (
              <div className="h-6 w-px bg-gray-300 dark:bg-gray-600 flex-shrink-0" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default TabsNavigation;