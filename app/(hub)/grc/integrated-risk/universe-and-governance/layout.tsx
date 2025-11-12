"use client";

import { usePathname } from "next/navigation";
import type React from "react";
import UniverseTabsNavigation, { universeTabs } from "./_components/UniverseTabsNavigation";

interface UniverseAndGovernanceLayoutProps {
  children: React.ReactNode;
}

const UniverseAndGovernanceLayout: React.FC<UniverseAndGovernanceLayoutProps> = ({ children }) => {
  const pathname = usePathname();

  // Determine active tab based on pathname
  const activeTab = universeTabs.find(tab => pathname.includes(tab.id))?.id || universeTabs[0].id;

  return (
    <div className="min-h-screen">
      <div className="container mx-auto">
        <UniverseTabsNavigation activeTab={activeTab} />
      </div>
      <div className="container mx-auto">
        <div role="tabpanel" id={`tabpanel-${activeTab}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default UniverseAndGovernanceLayout;
