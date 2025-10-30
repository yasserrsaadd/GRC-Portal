"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { Cell, Label, Pie, PieChart, ResponsiveContainer } from "recharts";

// Define colors for each asset class
const assetClassColors: Record<string, string> = {
  "Listed Equity": "#00C0A9",
  "Business Loans": "#9160C1",
  "Real Estate": "#F4B351",
  "Project Finance": "#298BED",
  "Sovereign Bonds": "#0C3360",
  "Motor Vehicle": "#597DA6",
};

interface AssetClassItem {
  asset_class: string;
  financed_emissions: number;
}

interface ChartDataResponse {
  total_financed_emissions: number;
  asset_class_breakdown: AssetClassItem[];
}

interface ChartDataItem {
  name: string;
  value: number;
  color: string;
  rawValue: number;
}

const KeyMetrics: React.FC = () => {
  const [chartData, setChartData] = useState<ChartDataItem[]>([]);

  useEffect(() => {
    const ChartData: ChartDataResponse = {
      total_financed_emissions: 0,
      asset_class_breakdown: [
        { asset_class: "Business Loans", financed_emissions: 118 },
        { asset_class: "Listed Equity", financed_emissions: 175 },
        { asset_class: "Motor Vehicle", financed_emissions: 64 },
        { asset_class: "Project Finance", financed_emissions: 100 },
        { asset_class: "Real Estate", financed_emissions: 206 },
        { asset_class: "Sovereign Bonds", financed_emissions: 200 },
      ],
    };

    transformDataForChart(ChartData);
  }, []);

  const transformDataForChart = (data: ChartDataResponse) => {
    if (!data || !data.asset_class_breakdown) return;

    const totalEmissions =
      data.total_financed_emissions ||
      data.asset_class_breakdown.reduce(
        (sum, item) => sum + (item.financed_emissions || 0),
        0
      );

    const formattedData: ChartDataItem[] = data.asset_class_breakdown
      .filter((item) => item.financed_emissions > 0)
      .map((item) => {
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

  const renderCustomLabel = (entry: ChartDataItem) => {
    return `${entry.value}%`;
  };

  return (
    <div className="flex flex-col text-[#272727] dark:text-[#FFFFFF] w-full gap-4 bg-white dark:bg-[#1E1E1E] dark:border-[#333333] border border-[#E8E7EA] rounded-lg p-4">
      <h2 className="text-2xl font-bold">Emissions by Asset Class</h2>

      <div className="flex flex-col lg:flex-row w-full items-center justify-around h-auto md:h-96 bg-white dark:bg-[#1E1E1E] rounded-lg gap-4">
        <div className="w-full md:w-[60%] flex justify-center items-center">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={(entry) => renderCustomLabel(entry)}
                outerRadius={100}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="w-full md:w-[37%] flex flex-col justify-center items-center">
          <ul className="grid grid-cols-1 gap-4">
            {chartData.map((item) => (
              <li key={item.name} className="flex items-center gap-3">
                <span
                  className="w-4 h-4 inline-block rounded-sm"
                  style={{ backgroundColor: item.color }}
                ></span>
                <span className="font-medium flex-grow">{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default KeyMetrics;