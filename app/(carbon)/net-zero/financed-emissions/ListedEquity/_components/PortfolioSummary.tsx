"use client";

import type React from "react";

interface PortfolioSummaryProps {
  totalLoans?: number;
  portfolioValue?: number;
  avgDataQuality?: string | number;
}

const PortfolioSummary: React.FC<PortfolioSummaryProps> = ({
  totalLoans = 0,
  portfolioValue = 0,
  avgDataQuality = "-",
}) => {
  return (
    <div className="flex flex-col gap-4 rounded-[10px] bg-white dark:bg-[#1E1E1E] p-4 border-[#E8E7EA] dark:border-[#333333] border">
      <div className="flex justify-between divide-x-2 divide-solid dark:divide-[#333333] gap-4 rounded-lg bg-white dark:bg-[#252525] dark:border-[#333333] border-[#E8E7EA] border">
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-[#272727] dark:text-[#FFFFFF] text-lg font-bold">
            Total Loans
          </h3>
          <p className="text-[#07838F] text-3xl font-bold">{totalLoans}</p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-[#272727] dark:text-[#FFFFFF] text-lg font-bold">
            Portfolio Value
          </h3>
          <p className="text-[#07838F] text-3xl font-bold">
            ${portfolioValue}M
          </p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-[#272727] dark:text-[#FFFFFF] text-lg font-bold">
            Avg Data Quality
          </h3>
          <p className="text-[#07838F] text-3xl font-bold">{avgDataQuality}</p>
        </div>
      </div>
    </div>
  );
};

export default PortfolioSummary;