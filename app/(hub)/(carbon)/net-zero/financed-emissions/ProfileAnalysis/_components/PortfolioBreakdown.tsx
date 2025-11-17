"use client";

import { useState } from "react";

interface AssetClassBreakdownItem {
  portfolio_value?: number;
  financed_emissions?: number;
  emissions_intensity?: number;
  data_quality?: number;
}

interface AssetClassBreakdown {
  business_loans?: AssetClassBreakdownItem;
  listed_equity?: AssetClassBreakdownItem;
  motor_vehicle?: AssetClassBreakdownItem;
  project_finance?: AssetClassBreakdownItem;
  real_estate?: AssetClassBreakdownItem;
  sovereign_bonds?: AssetClassBreakdownItem;
}

interface AnalysisData {
  asset_class_breakdown?: AssetClassBreakdown;
  emissions_intensity?: number;
  total_financed_emissions?: number;
  weighted_data_quality?: number;
}

interface AssetClass {
  asset_class: string;
  portfolio_value: number;
  financed_emissions: number;
  emissions_intensity: number;
  data_quality: number;
}

interface PortfolioBreakdownProps {
  analysisData: AnalysisData;
}

const PortfolioBreakdown: React.FC<PortfolioBreakdownProps> = ({
  analysisData,
}) => {
  const [portfolioData] = useState({
    asset_class_breakdown: [
      {
        asset_class: "Business Loans",
        portfolio_value:
          analysisData?.asset_class_breakdown?.business_loans?.portfolio_value ||
          0,
        financed_emissions:
          analysisData?.asset_class_breakdown?.business_loans
            ?.financed_emissions || 0,
        emissions_intensity:
          analysisData?.asset_class_breakdown?.business_loans
            ?.emissions_intensity || 0,
        data_quality:
          analysisData?.asset_class_breakdown?.business_loans?.data_quality ||
          0,
      },
      {
        asset_class: "Listed Equity",
        portfolio_value:
          analysisData?.asset_class_breakdown?.listed_equity?.portfolio_value ||
          0,
        financed_emissions:
          analysisData?.asset_class_breakdown?.listed_equity
            ?.financed_emissions || 0,
        emissions_intensity:
          analysisData?.asset_class_breakdown?.listed_equity
            ?.emissions_intensity || 0,
        data_quality:
          analysisData?.asset_class_breakdown?.listed_equity?.data_quality || 0,
      },
      {
        asset_class: "Motor Vehicle",
        portfolio_value:
          analysisData?.asset_class_breakdown?.motor_vehicle?.portfolio_value ||
          0,
        financed_emissions:
          analysisData?.asset_class_breakdown?.motor_vehicle
            ?.financed_emissions || 0,
        emissions_intensity:
          analysisData?.asset_class_breakdown?.motor_vehicle
            ?.emissions_intensity || 0,
        data_quality:
          analysisData?.asset_class_breakdown?.motor_vehicle?.data_quality || 0,
      },
      {
        asset_class: "Project Finance",
        portfolio_value:
          analysisData?.asset_class_breakdown?.project_finance
            ?.portfolio_value || 0,
        financed_emissions:
          analysisData?.asset_class_breakdown?.project_finance
            ?.financed_emissions || 0,
        emissions_intensity:
          analysisData?.asset_class_breakdown?.project_finance
            ?.emissions_intensity || 0,
        data_quality:
          analysisData?.asset_class_breakdown?.project_finance?.data_quality ||
          0,
      },
      {
        asset_class: "Real Estate",
        portfolio_value:
          analysisData?.asset_class_breakdown?.real_estate?.portfolio_value ||
          0,
        financed_emissions:
          analysisData?.asset_class_breakdown?.real_estate
            ?.financed_emissions || 0,
        emissions_intensity:
          analysisData?.asset_class_breakdown?.real_estate
            ?.emissions_intensity || 0,
        data_quality:
          analysisData?.asset_class_breakdown?.real_estate?.data_quality || 0,
      },
      {
        asset_class: "Sovereign Bonds",
        portfolio_value:
          analysisData?.asset_class_breakdown?.sovereign_bonds
            ?.portfolio_value || 0,
        financed_emissions:
          analysisData?.asset_class_breakdown?.sovereign_bonds
            ?.financed_emissions || 0,
        emissions_intensity:
          analysisData?.asset_class_breakdown?.sovereign_bonds
            ?.emissions_intensity || 0,
        data_quality:
          analysisData?.asset_class_breakdown?.sovereign_bonds?.data_quality ||
          0,
      },
    ],
    emissions_intensity: analysisData?.emissions_intensity || 0,
    total_financed_emissions: analysisData?.total_financed_emissions || 0,
    weighted_data_quality: analysisData?.weighted_data_quality || 0,
  });

  const formatNumber = (number: number | undefined | null): string => {
    if (number === undefined || number === null) return "0";

    if (number >= 1_000_000_000) {
      return (number / 1_000_000_000).toFixed(2) + "B";
    } else if (number >= 1_000_000) {
      return (number / 1_000_000).toFixed(2) + "M";
    } else if (number >= 1_000) {
      return (number / 1_000).toFixed(2) + "K";
    }
    return number.toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  const calculateColumnTotals = () => {
    const assets = portfolioData.asset_class_breakdown;

    const totalPortfolioValue = assets.reduce(
      (total, item) => total + (item.portfolio_value || 0),
      0
    );
    const totalFinancedEmissions = assets.reduce(
      (total, item) => total + (item.financed_emissions || 0),
      0
    );
    const totalEmissionsIntensity = assets.reduce(
      (total, item) => total + (item.emissions_intensity || 0),
      0
    );
    const totalDataQuality = assets.reduce(
      (total, item) => total + (item.data_quality || 0),
      0
    );

    return {
      totalPortfolioValue,
      totalFinancedEmissions,
      totalEmissionsIntensity,
      totalDataQuality,
    };
  };

  const totals = calculateColumnTotals();

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-xl bg-bg-3 p-4 border border-border-subtle">
        <h1 className="text-xl font-bold p-2 text-text rounded-xl">
          Portfolio Breakdown
        </h1>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="border text-text border-border-subtle bg-bg-2">
              <tr className="font-bold">
                <th className="text-start p-3 border border-border-subtle">
                  Asset Class
                </th>
                <th className="text-start p-3 border border-border-subtle">
                  Portfolio Value ($)
                </th>
                <th className="text-start p-3 border border-border-subtle">
                  Financed Emissions (tCO₂e)
                </th>
                <th className="text-start p-3 border border-border-subtle">
                  Emissions Intensity (tCO₂e/$M)
                </th>
                <th className="text-start p-3 border border-border-subtle">
                  Data Quality (1-5)
                </th>
              </tr>
            </thead>
            <tbody>
              {portfolioData.asset_class_breakdown.map(
                (assetClass, index) => (
                  <tr
                    key={index}
                    className="border text-text border-border-subtle hover:bg-bg-2"
                  >
                    <td className="p-3 font-medium border border-border-subtle">
                      {assetClass.asset_class}
                    </td>
                    <td className="p-3 border border-border-subtle">
                      {formatNumber(assetClass.portfolio_value)}
                    </td>
                    <td className="p-3 border border-border-subtle">
                      {formatNumber(assetClass.financed_emissions)}
                    </td>
                    <td className="p-3 border border-border-subtle">
                      {formatNumber(assetClass.emissions_intensity)}
                    </td>
                    <td className="p-3 border border-border-subtle">
                      {assetClass.data_quality
                        ? assetClass.data_quality.toFixed(1)
                        : "0"}
                    </td>
                  </tr>
                )
              )}
              <tr className="border border-border-subtle font-bold text-text bg-bg-2">
                <td className="p-3 font-bold border border-border-subtle">
                  TOTAL
                </td>
                <td className="p-3 border border-border-subtle">
                  {formatNumber(totals.totalPortfolioValue)}
                </td>
                <td className="p-3 border border-border-subtle">
                  {formatNumber(totals.totalFinancedEmissions)}
                </td>
                <td className="p-3 border border-border-subtle">
                  {formatNumber(totals.totalEmissionsIntensity)}
                </td>
                <td className="p-3 border border-border-subtle">
                  {totals.totalDataQuality.toFixed(1)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PortfolioBreakdown;