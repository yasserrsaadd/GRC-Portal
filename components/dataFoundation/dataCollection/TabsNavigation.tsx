"use client";

import { Database, Server, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import type React from "react";


export interface dataCollectionTab {
  id: string;
  title: string;
  path: string;
  icon: any;
}

export const dataCollectionTabs: dataCollectionTab[] = [
  {
    id: "connectors",
    title: "Connectors",
    path: "/data-foundation/data-collection/connectors",
    icon: Database,
  },
  {
    id: "data-scrapping",
    title: "Data Scrapping",
    path: "/data-foundation/data-collection/data-scrapping",
    icon: Server,

  },
  {
    id: "ai-driven",
    title: "AI Driven",
    path: "/data-foundation/data-collection/ai-driven",
    icon: Sparkles,
  },
  
];

interface TabsNavigationProps {
  activeTab: string;
  onTabChange?: (tabId: string) => void;
}

const DataCollectionTabsNavigation: React.FC<TabsNavigationProps> = ({ activeTab, onTabChange }) => {
  const router = useRouter();

  const handleTabClick = (tabId: string) => {
    if (onTabChange) {
      onTabChange(tabId);
    } else {
      const tab = dataCollectionTabs.find(t => t.id === tabId);
      if (tab) {
        router.push(tab.path);
      }
    }
  };

  return (
    <div className="w-full">
      <div
        className="grid grid-cols-3 gap-4 mb-3 p-3 border-2 border-border-muted rounded-xl bg-background"
        role="tablist"
        aria-label="Data collection Tabs"
      >
        {dataCollectionTabs.map((tab) => (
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
            className={`rounded-xl p-4 w-full text-left transition-all flex items-center gap-2 ${activeTab === tab.id
                ? 'border-l-4 bg-primary/10 border-primary text-primary font-medium'
                : 'border-2 bg-transparent border-border-muted hover:bg-primary/5'
              }`}
          >
            <tab.icon className="w-5 h-5" />
            <span>{tab.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default DataCollectionTabsNavigation;
