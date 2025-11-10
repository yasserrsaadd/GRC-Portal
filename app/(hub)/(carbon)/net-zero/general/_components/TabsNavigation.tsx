"use client";

import { cn } from "@/lib/utils";
import {
  CollectIconColord,
  CollectIconUnColord,
  DefaultColoredIcon,
  DefaultUnColoredIcon,
  MeasureIconColord,
  MeasureIconUnColord,
  ReportIconColord,
  ReportIconUnColord,
  ReviewIconColord,
  ReviewIconUncolord,
} from "@/public/assets/icons";
import { useRouter } from "next/navigation";
import React from "react";

export interface Tab {
  id: string;
  title: string;
  colordIcon: () => React.JSX.Element;
  unColoredIcon: () => React.JSX.Element;
  path: string;
}

export const tabs: Tab[] = [
  {
    id: "emission-overview",
    title: "Emission Overview",
    colordIcon: DefaultColoredIcon,
    unColoredIcon: DefaultUnColoredIcon,
    path: "/net-zero/general/emission-overview",
  },
  {
    id: "collect",
    title: "Collect",
    colordIcon: CollectIconColord,
    unColoredIcon: CollectIconUnColord,
    path: "/net-zero/general/collect",
  },
  {
    id: "review",
    title: "Review",
    colordIcon: ReviewIconColord,
    unColoredIcon: ReviewIconUncolord,
    path: "/net-zero/general/review",
  },
  {
    id: "measure",
    title: "Measure",
    colordIcon: MeasureIconColord,
    unColoredIcon: MeasureIconUnColord,
    path: "/net-zero/general/measure",
  },
  {
    id: "report",
    title: "Report",
    colordIcon: ReportIconColord,
    unColoredIcon: ReportIconUnColord,
    path: "/net-zero/general/report",
  },
];

interface TabsNavigationProps {
  activeTab: string;
  onTabChange?: (tabId: string) => void;
}

const TabsNavigation = ({ activeTab, onTabChange }: TabsNavigationProps) => {
  const router = useRouter();

  const handleTabClick = (tabId: string) => {
    if (onTabChange) {
      onTabChange(tabId);
    } else {
      const tab = tabs.find((t) => t.id === tabId);
      if (tab) {
        router.push(tab.path);
      }
    }
  };

  return (
    <div className="w-full">
      <div
        className="flex flex-wrap gap-4 justify-center items-center"
        role="tablist"
        aria-label="Emission Calculation Tabs"
        aria-orientation="horizontal"
      >
        {tabs.map((tab, index) => {
          const isActive = activeTab === tab.id;
          const IconComponent = isActive ? tab.colordIcon : tab.unColoredIcon;

          return (
            <React.Fragment key={tab.id}>
              <button
                onClick={() => handleTabClick(tab.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleTabClick(tab.id);
                  }
                }}
                role="tab"
                aria-selected={isActive} 
                aria-controls={`tabpanel-${tab.id}`} 
                className={cn(
                  "flex items-center m-1 gap-3 px-4 sm:px-6 py-4 whitespace-nowrap transition-all duration-200 hover:bg-white dark:hover:bg-gray-800 hover:rounded-lg min-w-fit ",
                  isActive
                    ? "text-primary-active"
                    : "border-transparent text-muted-foreground dark:text-muted-foreground hover:text-accent-foreground dark:hover:text-accent-foreground" 
                )}
              >
                <div className="flex items-center justify-center w-5 h-5 flex-shrink-0">
                  <IconComponent />
                </div>
                <span className="font-medium text-sm sm:text-base">
                  {tab.title}
                </span>
              </button>
              
              {index < tabs.length - 1 && (
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600 flex-shrink-0" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default TabsNavigation;