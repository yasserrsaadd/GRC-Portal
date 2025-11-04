"use client";

import type React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface ChartDataItem {
  label: string;
  Current: number;
  Remaining: number;
}

const data: ChartDataItem[] = [
  { label: "TechSolutionsInc", Current: 43, Remaining: 57 },
  { label: "Retail Partners", Current: 34, Remaining: 66 },
  { label: "FinServices Group", Current: 48, Remaining: 52 },
  { label: "InDesign", Current: 12, Remaining: 88 },
  { label: "AgroFresh", Current: 90, Remaining: 10 },
];

const RiskExposureSummary: React.FC = () => {
  return (
    <div className="bg-white dark:bg-[#E8E7EA] p-5 rounded-lg border border-gray-200 dark:border-[#444] w-full">
      <h3 className="text-2xl font-bold text-[#272727] dark:text-white mb-4">
        Risk Exposure Summary
      </h3>
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 20, right: 30, left: 120, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis 
              type="number" 
              stroke="#666"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              type="category"
              dataKey="label"
              stroke="#666"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #ccc',
                borderRadius: '6px',
              }}
            />
            <Legend 
              wrapperStyle={{ paddingTop: '10px' }}
            />
            <Bar 
              dataKey="Current" 
              stackId="a" 
              fill="rgba(7, 131, 143, 1)" 
              radius={[0, 0, 0, 0]}
            />
            <Bar 
              dataKey="Remaining" 
              stackId="a" 
              fill="rgba(244, 179, 81, 1)"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RiskExposureSummary;