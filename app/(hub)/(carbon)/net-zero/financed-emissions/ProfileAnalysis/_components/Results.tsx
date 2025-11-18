"use client";

import React from "react";

interface AnalysisData {
  total_financed_emissions?: number;
  emissions_intensity?: number;
  weighted_data_quality?: number;
}

interface ResultsProps {
  analysisData: AnalysisData;
}

const Results: React.FC<ResultsProps> = ({ analysisData }) => {
  const formatNumber = (number: number): string => {
    if (number >= 1000000000) {
      return (number / 1000000000).toFixed(2) + "B";
    } else if (number >= 1000000) {
      return (number / 1000000).toFixed(2) + "M";
    } else if (number >= 1000) {
      return (number / 1000).toFixed(2) + "K";
    }
    return number.toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-xl bg-bg-2 p-4 text-text border border-border-subtle">
        <div className="flex flex-row gap-6 justify-between items-center p-4 bg-bg-2">
          <div className="flex flex-col items-center gap-4 bg-bg-2 p-4 rounded-lg w-1/3">
            <p className="text-xl">Total Financed Emissions</p>
            <p className="text-xl font-bold text-primary">
              {formatNumber(analysisData?.total_financed_emissions || 0)} tCO₂e
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 bg-bg-2 p-4 rounded-lg w-1/3">
            <p className="text-xl">Emissions Intensity</p>
            <p className="text-xl font-bold text-primary">
              {formatNumber(analysisData?.emissions_intensity || 0)} tCO₂e/$M
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 bg-bg-2 p-4 rounded-lg w-1/3">
            <p className="text-xl">Weighted Data Quality</p>
            <p className="text-xl font-bold text-primary">
              {analysisData?.weighted_data_quality || 0}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;