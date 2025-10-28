"use client";

import React from "react";

interface PortfolioSummaryProps {
  totalBorrowers?: number;
  outstandingLoans?: number;
  industrySectors?: number;
  avgDataQuality?: string | number;
}

const PortfolioSummary: React.FC<PortfolioSummaryProps> = ({
  totalBorrowers = 0,
  outstandingLoans = 0,
  industrySectors = 2024,
  avgDataQuality = "-",
}) => {
  return (
    <div className="flex flex-col gap-4 rounded-[10px] bg-white dark:bg-[#1E1E1E] p-4 border-[#E8E7EA] dark:border-[#333333] border">
      <div className="flex flex-col md:flex-row justify-between divide-y md:divide-y-0 md:divide-x-2 divide-solid dark:divide-[#333333] gap-4 rounded-lg bg-white dark:bg-[#1E1E1E] border-[#E8E7EA] dark:border-[#333333] border">
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-[#272727] dark:text-[#FFFFFF] text-lg font-bold">
            Total Borrowers
          </h3>
          <p className="text-[#07838F] text-3xl font-bold">{totalBorrowers}</p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-[#272727] dark:text-[#FFFFFF] text-lg font-bold">
            Outstanding Loans
          </h3>
          <p className="text-[#07838F] text-3xl font-bold">
            ${outstandingLoans}B
          </p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-[#272727] dark:text-[#FFFFFF] text-lg font-bold">
            Industry Sectors
          </h3>
          <p className="text-[#07838F] text-3xl font-bold">{industrySectors}</p>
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