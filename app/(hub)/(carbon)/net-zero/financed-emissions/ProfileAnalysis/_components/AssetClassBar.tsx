"use client";

import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface AssetClassConfig {
  color: string;
  abbr: string;
}

interface AssetClassData {
  business_loans?: { emission_intensity?: number };
  listed_equity?: { emission_intensity?: number };
  motor_vehicle?: { emission_intensity?: number };
  project_finance?: { emission_intensity?: number };
  real_estate?: { emission_intensity?: number };
  sovereign_bonds?: { emission_intensity?: number };
}

interface AssetClassBarProps {
  analysisData: AssetClassData;
}

const assetClassConfig: Record<string, AssetClassConfig> = {
  "Listed Equity": { color: "var(--chart-2)", abbr: "Equity" },
  "Business Loans": { color: "var(--chart-4)", abbr: "Loans" },
  "Real Estate": { color: "var(--chart-10)", abbr: "RE" },
  "Project Finance": { color: "var(--chart-1)", abbr: "Project" },
  "Sovereign Bonds": { color: "var(--chart-5)", abbr: "Sovgn" },
  "Motor Vehicle": { color: "var(--chart-3)", abbr: "Auto" },
};

const AssetClassBar: React.FC<AssetClassBarProps> = ({ analysisData }) => {
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    const ChartData = {
      asset_class_breakdown: [
        {
          asset_class: "Listed Equity",
          emissions_intensity:
            analysisData?.listed_equity?.emission_intensity || 0,
        },
        {
          asset_class: "Business Loans",
          emissions_intensity:
            analysisData?.business_loans?.emission_intensity || 0,
        },
        {
          asset_class: "Real Estate",
          emissions_intensity:
            analysisData?.real_estate?.emission_intensity || 0,
        },
        {
          asset_class: "Project Finance",
          emissions_intensity:
            analysisData?.project_finance?.emission_intensity || 0,
        },
        {
          asset_class: "Sovereign Bonds",
          emissions_intensity:
            analysisData?.sovereign_bonds?.emission_intensity || 0,
        },
        {
          asset_class: "Motor Vehicle",
          emissions_intensity:
            analysisData?.motor_vehicle?.emission_intensity || 0,
        },
      ],
    };
    transformDataForChart(ChartData);
  }, [analysisData]);

  const transformDataForChart = (data: any) => {
    if (!data || !data.asset_class_breakdown) return;

    const barData = data.asset_class_breakdown
      .map((item: any) => ({
        name: assetClassConfig[item.asset_class]?.abbr || item.asset_class,
        value: item.emissions_intensity,
        color: assetClassConfig[item.asset_class]?.color || "#CCCCCC",
        fullName: item.asset_class,
      }));

    setChartData(barData);
  };


const formatEmissionsValue = (value: number): number => {
    if (value > 1000000) return value / 1000000;
    if (value > 1000) return value / 1000;
    return value;
  };
const formatYAxisLabel = (value: number): string => {
  if (value === 0) return "0";

  const str = Math.abs(value).toString();

  const firstThree = str.slice(0, 3);

  return firstThree;
};


  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-bg-2 border border-border-subtle p-3 rounded-lg shadow-lg">
          <p className="text-text font-semibold">
            {payload[0].payload.fullName}
          </p>
          <p className="text-text">
            {payload[0].value.toFixed(1)} tCO₂e per $1M invested
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col text-text w-full gap-4 bg-bg-2 border border-border-subtle rounded-lg p-4">
      <h2 className="text-2xl font-bold text-text">Emissions Intensity by Asset Class</h2>

      <div className="flex flex-col md:flex-row w-full h-auto md:h-96 bg-bg-2 rounded-lg">
          <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
            <XAxis 
              dataKey="name" 
              tick={{ fill: 'var(--text-muted)', fontSize: 14 }}
              axisLine={{ stroke: 'var(--border-subtle)' }}
              tickLine={false}
            />
            <YAxis 
              tickFormatter={formatYAxisLabel}
              tick={{ fill: 'var(--text-muted)', fontSize: 14 }}
              axisLine={false}
              tickLine={false}
              domain={[0, 'auto']}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0, 0, 0, 0.05)' }} />
            <Bar 
              dataKey="value" 
              radius={[8, 8, 0, 0]}
              maxBarSize={80}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-center text-text-muted text-sm -mt-10">tCO₂e per $1M invested</p>
    </div>
  );
};

export default AssetClassBar;