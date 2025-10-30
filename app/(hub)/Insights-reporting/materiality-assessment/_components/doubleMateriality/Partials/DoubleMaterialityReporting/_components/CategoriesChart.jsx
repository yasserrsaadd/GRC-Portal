"use client"

import { FaCircle } from "react-icons/fa";
import { Pie, PieChart } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export default function CategoriesChart({ GetDynamicData }) {
  // Categories chart data
  const categoriesChartData = [
    {
      name: "Governance",
      value: GetDynamicData?.categories?.Governance || 0,
      fill: "#ef4444",
    },
    {
      name: "Environment",
      value: GetDynamicData?.categories?.Environmental || 0,
      fill: "#eab308",
    },
    {
      name: "Social",
      value: GetDynamicData?.categories?.Social || 0,
      fill: "#22c55e",
    },
    {
      name: "Economic",
      value: GetDynamicData?.categories?.Economic || 0,
      fill: "#3b82f6",
    },
  ];

  const categoriesChartConfig = {
    Governance: {
      label: "Governance",
      color: "#ef4444",
    },
    Environment: {
      label: "Environment",
      color: "#eab308",
    },
    Social: {
      label: "Social",
      color: "#22c55e",
    },
    Economic: {
      label: "Economic",
      color: "#3b82f6",
    },
  };

  return (
    <div className="col-span-1 border-e-2 border-gray-400">
      <h1 className="text-center font-bold text-base">Topics - Category</h1>
      <div className="md:flex justify-around items-center mt-5">
        <div>
          <p className="flex items-center text-base font-bold">
            <FaCircle className="text-[#EF4444] me-2" /> governance
          </p>
          <p className="flex items-center text-base font-bold">
            <FaCircle className="text-[#EAB308] me-2" /> environment
          </p>
          <p className="flex items-center text-base font-bold">
            <FaCircle className="text-[#22C55E] me-2" /> social
          </p>
          <p className="flex items-center text-base font-bold">
            <FaCircle className="text-[#3B82F6] me-2" /> economic
          </p>
        </div>

        <div className="mt-5 md:mt-0 w-32 h-32">
          <ChartContainer
            config={categoriesChartConfig}
            className="w-full h-full"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
                className="bg-black"
              />
              <Pie
                data={categoriesChartData}
                dataKey="value"
                nameKey="name"
                innerRadius={30}
                strokeWidth={0}
              />
            </PieChart>
          </ChartContainer>
        </div>
      </div>
    </div>
  );
}