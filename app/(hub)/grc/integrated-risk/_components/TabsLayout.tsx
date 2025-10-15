"use client";

import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import TabsNavigation, { tabs } from "./TabsNavigation";
import { Spinner } from "@/components/ui/spinner";

const UniverseAndGovernance = dynamic(() => import("../universe-and-governance/page"), {
  loading: () => <Spinner className="size-8" />
});

const IroAssessment = dynamic(() => import("../iro-assessment/page"), {
  loading: () => <Spinner className="size-8" />
});

const MitigationStrategies = dynamic(() => import("../mitigation-strategies/page"), {
  loading: () => <Spinner className="size-8" />
});

const Analytics = dynamic(() => import("../analytics/page"), {
  loading: () => <Spinner className="size-8" />
});

const Audit = dynamic(() => import("../audit/page"), {
  loading: () => <Spinner className="size-8" />
});

const Reporting = dynamic(() => import("../reporting/page"), {
  loading: () => <Spinner className="size-8" />
});

const TabsLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const currentTab = tabs.find(tab => pathname.includes(tab.id));
    if (currentTab) {
      setActiveTab(currentTab.id);
    }
  }, [pathname]);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    const tab = tabs.find(t => t.id === tabId);
    if (tab) {
      router.push(tab.path);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "universe-and-governance":
        return <UniverseAndGovernance />;
      case "iro-assessment":
        return <IroAssessment />;
      case "mitigation-strategies":
        return <MitigationStrategies />;
      case "analytics":
        return <Analytics />;
      case "audit":
        return <Audit />;
      case "reporting":
        return <Reporting />;
      default:
        return (
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-500">Select a tab to view content</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen">
      <TabsNavigation activeTab={activeTab} onTabChange={handleTabChange} />
      <div className="container mx-auto">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default TabsLayout;