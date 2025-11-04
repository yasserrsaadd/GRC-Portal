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
  CurrentScore: number;
  TargetScore: number;
}

const OverView: React.FC = () => {
  const data: ChartDataItem[] = [
    { label: "ESMS", CurrentScore: 3, TargetScore: 0.65 },
    {
      label: "Labour & Working Conditions",
      CurrentScore: 0.5,
      TargetScore: 2.25,
    },
    { label: "Resource Efficiency", CurrentScore: 0.35, TargetScore: 2.85 },
    { label: "Community Impact", CurrentScore: 3.75, TargetScore: 3.1 },
    { label: "Land & Biodiversity", CurrentScore: 0.25, TargetScore: 4.25 },
    { label: "Indigenous & Cultural", CurrentScore: 4.75, TargetScore: 1.25 },
    { label: "GCF Requirements", CurrentScore: 3.3, TargetScore: 4.15 },
    { label: "Monitoring & Reporting", CurrentScore: 4.1, TargetScore: 2 },
  ];

  return (
    <div className="bg-[#FFFFFF] w-full dark:bg-[#1E1E1E] border border-[#E8E7EA] p-5 rounded-lg dark:border-[#444444]">
      <h3 className="text-2xl font-bold text-[#272727] dark:text-[#FFFFFF] mb-4">
        Real-time ESG performance overview
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis
            dataKey="label"
            className="text-xs"
            tick={{ fill: "currentColor" }}
          />
          <YAxis className="text-xs" tick={{ fill: "currentColor" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--background))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "6px",
            }}
          />
          <Legend />
          <Bar dataKey="CurrentScore" fill="rgba(7, 131, 143, 1)" />
          <Bar dataKey="TargetScore" fill="rgba(244, 179, 81, 1)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default OverView;