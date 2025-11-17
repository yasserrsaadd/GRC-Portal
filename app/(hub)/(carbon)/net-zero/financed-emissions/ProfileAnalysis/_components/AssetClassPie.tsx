"use client";

import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface AssetClassBreakdown {
  business_loans?: { financed_emissions?: number };
  listed_equity?: { financed_emissions?: number };
  motor_vehicle?: { financed_emissions?: number };
  project_finance?: { financed_emissions?: number };
  real_estate?: { financed_emissions?: number };
  sovereign_bonds?: { financed_emissions?: number };
}

interface AnalysisData {
  total_financed_emissions?: number;
  asset_class_breakdown?: AssetClassBreakdown;
}

interface ChartDataItem {
  name: string;
  value: number;
  color: string;
  rawValue: number;
}

interface AssetClassPieProps {
  analysisData: AnalysisData;
}

const assetClassColors: Record<string, string> = {
  "Listed Equity": "var(--chart-1)",
  "Business Loans": "var(--chart-5)",
  "Real Estate": "var(--chart-10)",
  "Project Finance": "var(--chart-2)",
  "Sovereign Bonds": "var(--chart-7)",
  "Motor Vehicle": "var(--chart-8)",
};

const AssetClassPie: React.FC<AssetClassPieProps> = ({ analysisData }) => {
  const [chartData, setChartData] = useState<ChartDataItem[]>([]);

  useEffect(() => {
    const ChartData = {
      total_financed_emissions: analysisData?.total_financed_emissions || 0,
      asset_class_breakdown: [
        {
          asset_class: "Listed Equity",
          financed_emissions:
            analysisData?.asset_class_breakdown?.listed_equity
              ?.financed_emissions || 0,
        },
        {
          asset_class: "Business Loans",
          financed_emissions:
            analysisData?.asset_class_breakdown?.business_loans
              ?.financed_emissions || 0,
        },

        {
          asset_class: "Real Estate",
          financed_emissions:
            analysisData?.asset_class_breakdown?.real_estate
              ?.financed_emissions || 0,
        },

        {
          asset_class: "Project Finance",
          financed_emissions:
            analysisData?.asset_class_breakdown?.project_finance
              ?.financed_emissions || 0,
        },

        {
          asset_class: "Sovereign Bonds",
          financed_emissions:
            analysisData?.asset_class_breakdown?.sovereign_bonds
              ?.financed_emissions || 0,
        },

        {
          asset_class: "Motor Vehicle",
          financed_emissions:
            analysisData?.asset_class_breakdown?.motor_vehicle
              ?.financed_emissions || 0,
        },

      ],
    };

    transformDataForChart(ChartData);
  }, [analysisData]);

  const transformDataForChart = (data: any) => {
    if (!data || !data.asset_class_breakdown) return;

    const totalEmissions =
      data.total_financed_emissions ||
      data.asset_class_breakdown.reduce(
        (sum: number, item: any) => sum + (item.financed_emissions || 0),
        0
      );

    const formattedData = data.asset_class_breakdown
      .filter((item: any) => item.financed_emissions > 0)
      .map((item: any) => {
        const percentage = (item.financed_emissions / totalEmissions) * 100;
        return {
          name: item.asset_class,
          value: parseFloat(percentage.toFixed(2)),
          color: assetClassColors[item.asset_class] || "#CCCCCC",
          rawValue: item.financed_emissions,
        };
      });

    setChartData(formattedData);
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-bg-2 border border-border-subtle p-3 rounded-lg shadow-lg">
          <p className="text-text font-semibold">
            {payload[0].name}
          </p>
          <p className="text-text">
            {payload[0].value}%
          </p>
          <p className="text-text text-sm">
            {payload[0].payload.rawValue.toLocaleString()} tCO₂e
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col text-text w-full gap-4 bg-bg-2 border border-border-subtle rounded-lg p-4">
      <h2 className="text-2xl font-bold">Emissions by Asset Class</h2>

      <div className="flex flex-col md:flex-row w-full h-auto md:h-96 bg-bg-2 rounded-lg gap-8 p-6">
        <div className="w-full md:w-1/2 flex justify-center items-center">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={120}
                fill="var(--primary)"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="w-full md:w-1/2 flex flex-col justify-center items-center">
          <h3 className="font-semibold mb-4 text-lg">Asset Class Breakdown</h3>
          <ul className="grid grid-cols-1 gap-4 w-full">
            {chartData.map((item) => (
              <li key={item.name} className="flex items-center gap-3">
                <span
                  className="w-4 h-4 inline-block rounded-sm shrink-0"
                  style={{ backgroundColor: item.color }}
                ></span>
                <span className="font-medium grow ">{item.name}</span>
                <span className="font-bold">{item.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AssetClassPie;