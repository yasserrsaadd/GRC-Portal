'use client';

import * as React from "react";
import { GuideClient } from "./components/guides/Guide";
import { GuideContent } from "./components/guides/GuideContent";
import { TabsBar, type TabValue } from "./components/TabsBar";

export default function SuppliersPage() {
  const [tab, setTab] = React.useState<TabValue>("add");

  return (
    <div className="relative flex flex-col gap-y-2">
      <div>
        <h2 className="text-[#359A9B] text-3xl font-bold">Scope3Connect</h2>
        <p className="text-base text-gray-400 font-semibold">
          Supplier emissions data collection and AI estimation
        </p>
      </div>

      <div className="self-end">
        <GuideClient
          label="Guide"
          title="Dashboard Guide"
          description="Helpful tips for this page."
          variant="dialog"
          tab={tab}
        >
          <GuideContent tab={tab} />
        </GuideClient>
      </div>
      <TabsBar value={tab} onValueChange={setTab} />
    </div>
  );
}
