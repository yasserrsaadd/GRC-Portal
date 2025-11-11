"use client";

import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import type React from "react";
import { useEffect, useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import TabsNavigation, { tabs } from "./TabsNavigation";

const UniverseAndGovernance = dynamic(() => import("../universe-and-governance/page"), {
  loading: () => <div className="flex items-center justify-center h-screen">
    <Spinner className="size-8" />
  </div>
});

const IroAssessment = dynamic(() => import("../iro-assessment/page"), {
  loading: () => <div className="flex items-center justify-center h-screen">
    <Spinner className="size-8" />
  </div>
});

const MitigationStrategies = dynamic(() => import("../mitigation-strategies/page"), {
  loading: () => <div className="flex items-center justify-center h-screen">
    <Spinner className="size-8" />
  </div>
});

const Audit = dynamic(() => import("../audit/page"), {
  loading: () => <div className="flex items-center justify-center h-screen">
    <Spinner className="size-8" />
  </div>
});

const Reporting = dynamic(() => import("../reporting/page"), {
  loading: () => <div className="flex items-center justify-center h-screen">
    <Spinner className="size-8" />
  </div>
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