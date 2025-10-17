'use client';

import { GuideClient } from "./components/Guide";
import { TabsBar } from "./components/TabsBar";

export default function SuppliersPage() {
  return (
    <div className="relative flex flex-col gap-y-2">
      <div>
        <h2 className="text-[#359A9B] text-3xl font-bold">Scope3Connect</h2>
        <p className="text-base text-gray-400 font-semibold">
          Supplier emissions data collection and AI estimation</p>
      </div>
      <div className="self-end">
        <GuideClient
          label="Guide"
          title="Dashboard Guide"
          description="Helpful tips for this page."
          variant="dialog"
        />
      </div>
      <TabsBar />
    </div>
  )
}
