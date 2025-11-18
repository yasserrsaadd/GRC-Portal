"use client";
import React, { useState, useEffect } from "react";
import PortfolioBreakdown from "./_components/PortfolioBreakdown";
import Results from "./_components/Results";
import AssetClassPie from "./_components/AssetClassPie";
import AssetClassBar from "./_components/AssetClassBar";
import Requests from "@/lib/api/index";


interface AnalysisData {
  [key: string]: any;
}

const ProfileAnalysisView: React.FC = () => {
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await Requests.PCAF.getProfileAnalysis();
        if (response.success === true) {
          setAnalysisData(response.data);
        }
      } catch (err) {
        console.error("Error fetching profile analysis data:", err);
        setError(err as Error);
      }
    };

    fetchData();
  }, []);

  if (error) {
    return <div>Error loading data</div>;
  }

  if (!analysisData) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-4">
        <Results analysisData={analysisData} />
        <div className="flex flex-row w-full justify-between items-center gap-4">
          <div className="w-1/2">
            <AssetClassPie analysisData={analysisData} />
          </div>
          <div className="w-1/2">
            <AssetClassBar analysisData={analysisData.asset_class_breakdown} />
          </div>
        </div>
        <PortfolioBreakdown analysisData={analysisData} />
      </div>
    </div>
  );
};

export default ProfileAnalysisView;
