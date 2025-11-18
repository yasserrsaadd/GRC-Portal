"use client";

import DataCollectionTabsNavigation, { dataCollectionTabs } from "@/components/dataFoundation/dataCollection/TabsNavigation";
import { usePathname } from "next/navigation";
import type React from "react";


interface DataCollectionLayoutProps {
  children: React.ReactNode;
}

const DataCollectionLayout: React.FC<DataCollectionLayoutProps> = ({ children }) => {
  const pathname = usePathname();

  // Determine active tab based on pathname
  const activeTab = dataCollectionTabs.find(tab => pathname.includes(tab.id))?.id || dataCollectionTabs[0].id;

  return (
    <div className="min-h-screen">
        <div>
        <h2 className="text-primary text-2xl font-bold my-8">Data Collection</h2>
      </div>
      <div className="container mx-auto">
        <DataCollectionTabsNavigation activeTab={activeTab} />
      </div>
      <div className="container mx-auto">
        <div role="tabpanel" id={`tabpanel-${activeTab}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default DataCollectionLayout;
