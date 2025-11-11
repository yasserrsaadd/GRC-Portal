"use client";

import { usePathname } from "next/navigation";
import type React from "react";
import TabsNavigation, { tabs } from "./_components/TabsNavigation";

interface IntegratedRiskLayoutProps {
  children: React.ReactNode;
}

const IntegratedRiskLayout: React.FC<IntegratedRiskLayoutProps> = ({ children }) => {
  const pathname = usePathname();

  const isTabPage = tabs.some(tab => pathname.includes(tab.id)) && pathname !== "/grc/integrated-risk";

  if (isTabPage) {
    const activeTab = tabs.find(tab => pathname.includes(tab.id))?.id || tabs[0].id;

    return (
      <div className="min-h-screen">
        <div>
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
  }
 
  return <>{children}</>;
};

export default IntegratedRiskLayout;