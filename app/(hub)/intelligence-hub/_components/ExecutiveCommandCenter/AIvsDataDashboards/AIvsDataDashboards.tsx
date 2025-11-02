"use client";

import type React from "react";
import { useState } from "react";
import { LiaSyncAltSolid } from "react-icons/lia";
import CriticalAlerts from "./CriticalAlerts";
import ESGPerformance from "./ESGPerformance";
import Insights from "./Insights";
import KeyMetrics from "./KeyMetrics";
import OverView from "./OverView";
import RiskExposureSummary from "./RiskExposureSummary";

const AIvsDataDashboards: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("");

  const industries = [
    "Technology",
    "Finance",
    "Healthcare",
    "Energy",
    "Consumer Goods",
  ];

  const handleUpdateData = () => {
    console.log("Data updated");
    // Add your update logic here
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex w-full justify-end gap-2">
        <select
          value={selectedIndustry}
          onChange={(e) => setSelectedIndustry(e.target.value)}
          className="w-52 px-4 py-2 rounded-lg border border-[#E8E7EA] dark:border-[#444444] bg-white dark:bg-[#2d2d2d] text-[#272727] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#07838F]"
        >
          <option value="" disabled>
            Select Industry
          </option>
          {industries.map((industry) => (
            <option key={industry} value={industry}>
              {industry}
            </option>
          ))}
        </select>

        <button
          onClick={handleUpdateData}
          className="flex items-center gap-2 bg-[#07838F] px-4 py-2 rounded-md text-white font-normal text-lg hover:bg-[#286f75] transition-colors"
        >
          <LiaSyncAltSolid className="text-lg" />
          Update data
        </button>
      </div>

      <Insights />
      <OverView />
      <div className="flex max-md:flex-col justify-between gap-4">
        <CriticalAlerts />
        <KeyMetrics />
      </div>
      <RiskExposureSummary />
      <ESGPerformance />
    </div>
  );
};

export default AIvsDataDashboards;