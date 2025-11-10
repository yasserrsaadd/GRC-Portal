"use client";

import { usePathname } from "next/navigation";
import type React from "react";
import TabsNavigation, { tabs } from "./_components/TabsNavigation"; 

interface EmissionCalculationLayoutProps {
  children: React.ReactNode;
}

const EmissionCalculationLayout: React.FC<EmissionCalculationLayoutProps> = ({ children }) => {
  const pathname = usePathname();

  const activeTab = tabs.find(tab => pathname.includes(tab.id))?.id || tabs[0].id;

  return (
    <div className="min-h-screen">
      <div className="border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto">
          <TabsNavigation activeTab={activeTab} />
        </div>
      </div>
      
      <div className="container mx-auto p-6">
        <div role="tabpanel" id={`tabpanel-${activeTab}`} className="mt-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default EmissionCalculationLayout;