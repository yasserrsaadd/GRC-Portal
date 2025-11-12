"use client";

import { usePathname } from "next/navigation";
import type React from "react";
import DataValidationTabsNavigation, { dataValidationTabs } from "./_components/TabsNavigation";

interface DataValidationLayoutProps {
  children: React.ReactNode;
}

const DataValidationLayout: React.FC<DataValidationLayoutProps> = ({ children }) => {
  const pathname = usePathname();

  // Determine active tab based on pathname
  const activeTab = dataValidationTabs.find(tab => pathname.includes(tab.id))?.id || dataValidationTabs[0].id;

  return (
    <div className="min-h-screen">
        <div>
        <h2 className="text-primary text-2xl font-bold mb-4">Data Validation</h2>
      </div>
      <div className="container mx-auto">
        <DataValidationTabsNavigation activeTab={activeTab} />
      </div>
      <div className="container mx-auto">
        <div role="tabpanel" id={`tabpanel-${activeTab}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default DataValidationLayout;
