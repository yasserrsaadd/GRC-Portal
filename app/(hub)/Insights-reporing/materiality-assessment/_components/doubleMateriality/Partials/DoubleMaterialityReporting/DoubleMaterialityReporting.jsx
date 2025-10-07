"use client"

import { Spinner } from "@/components/ui/spinner";
import { useDoubleMateriality } from "@/context/DoubleMaterialityContext";
import HistoryPopUp from "../../../HistoryPopUp";
import Share from "../../../Share";
import { btnStyle, linkStyle } from "../../../StaticData";
import ViewPDF from "../../../ViewPDF";
import { Button } from "@/components/ui/button";
import { Area, AreaChart, CartesianGrid, XAxis, Label, Pie, PieChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useState } from "react";
import { useEffect } from "react";
import { FaCircle } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { MdHistory } from "react-icons/md";

export default function DoubleMaterialityReporting() {
  const { getDynamicData, GetDynamicData, lineData } = useDoubleMateriality();
  const [historyOpened, setHistoryOpened] = useState(false);
  useEffect(() => {
    getDynamicData();
  }, [getDynamicData]);

  // Chart configuration for Recharts
  const areaChartConfig = {
    Month: {
      label: "Month",
      color: "#2563eb",
    },
  };

  // Overall readiness score chart data
  const readinessChartData = [
    {
      name: "completed",
      value: (GetDynamicData?.overall_score || 0) * 20,
      fill: "#29919B",
    },
    {
      name: "remaining",
      value: 100 - (GetDynamicData?.overall_score || 0) * 20,
      fill: "#D4E9EB",
    },
  ];

  const readinessChartConfig = {
    completed: {
      label: "Completed",
      color: "#29919B",
    },
    remaining: {
      label: "Remaining",
      color: "#D4E9EB",
    },
  };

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
    <div className="flex items-center justify-center h-screen">
      {!GetDynamicData ? (
        <Spinner className="size-8 text-[#00C0A9]" />
      ) : (
        <div className="flex flex-col w-full left-section mt-5 min-h-svh">
          <div className="report-page flex flex-col lg:flex-row items-center lg:justify-between gap-y-3 flex-wrap mb-[38px]">
            <div>
              <HistoryPopUp
                open={historyOpened}
                onOpenChange={setHistoryOpened}
                assessmentType="Double Materiality"
              >
                <Button className={`${linkStyle}`}>
                  <MdHistory className="me-1" />
                  Assessment History
                </Button>
              </HistoryPopUp>
            </div>
            <div className="flex flex-col lg:flex-row items-center justify-center gap-6">

              <ViewPDF
                btnStyle={
                  GetDynamicData?.pdf_url
                    ? btnStyle
                    : "border-[1px] flex items-center px-2  h-[56px] w-[195px]  justify-center text-[17px] font-bold rounded-lg text-white border-[#D1D5DB] bg-[#D1D5DB] hover:text-white hover:bg-[#D1D5DB] cursor-not-allowed"
                }
                pdfUrl={GetDynamicData?.pdf_url}
                text={"View Report"}
                disabled={!GetDynamicData?.pdf_url && true}
              />

              <Share
                link={GetDynamicData?.pdf_url}
                btnStyle={
                  GetDynamicData?.pdf_url
                    ? btnStyle
                    : "border-[1px] flex items-center px-2  h-[56px] w-[195px]  justify-center text-[17px] font-bold rounded-lg text-white border-[#D1D5DB] bg-[#D1D5DB] hover:text-white hover:bg-[#D1D5DB] cursor-not-allowed"
                }
                disabled={!GetDynamicData?.pdf_url && true}
              />
              <Button
                className={
                  GetDynamicData?.pdf_url
                    ? linkStyle
                    : "border-[1px] flex items-center px-2  h-[56px] w-[195px]  justify-center text-[17px] font-bold rounded-lg text-white border-[#D1D5DB] bg-[#D1D5DB] hover:text-white hover:bg-[#D1D5DB] cursor-not-allowed"
                }
                href={GetDynamicData?.pdf_url}
                download
                disabled={!GetDynamicData?.pdf_url ? true : false}
              >
                Download Report
                <span>
                  <FiDownload className="text-lg ms-1" />
                </span>
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap mt-5 mb-7 gap-9 md:flex-nowrap">
            {/* overall readiness score chart */}
            <Card className="flex-grow md:w-1/2">
              <CardHeader className="items-center pb-0">
                <CardTitle>Overall readiness score</CardTitle>
                <CardDescription>
                  Current assessment score
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 pb-0">
                <ChartContainer
                  config={readinessChartConfig}
                  className="mx-auto aspect-square max-h-[250px]"
                >
                  <PieChart>
                    <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent hideLabel />}
                    />
                    <Pie
                      data={readinessChartData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={60}
                      strokeWidth={0}
                    >
                      <Label
                        content={({ viewBox }) => {
                          if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                            return (
                              <text
                                x={viewBox.cx}
                                y={viewBox.cy}
                                textAnchor="middle"
                                dominantBaseline="middle"
                              >
                                <tspan
                                  x={viewBox.cx}
                                  y={viewBox.cy}
                                  className="fill-foreground text-3xl font-bold"
                                >
                                  {GetDynamicData?.overall_score || 0}
                                </tspan>
                                <tspan
                                  x={viewBox.cx}
                                  y={(viewBox.cy || 0) + 24}
                                  className="fill-muted-foreground"
                                >
                                  Score
                                </tspan>
                              </text>
                            )
                          }
                        }}
                      />
                    </Pie>
                  </PieChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* progress tracker chart */}
            {lineData?.length > 0 ? (
              <Card className="flex-grow md:w-1/2">
                <CardHeader>
                  <CardTitle>Progress Tracker</CardTitle>
                  <CardDescription>
                    Showing progress over time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={areaChartConfig}>
                    <AreaChart
                      accessibilityLayer
                      data={lineData}
                      margin={{
                        left: 12,
                        right: 12,
                      }}
                    >
                      <CartesianGrid vertical={false} />
                      <XAxis
                        dataKey="date"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        tickFormatter={(value) => {
                          // Format the date to show just the month
                          const date = new Date(value);
                          return date.toLocaleDateString('en-US', { month: 'short' });
                        }}
                      />
                      <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent indicator="line" />}
                      />
                      <Area
                        dataKey="Month"
                        type="natural"
                        fill="var(--color-Month)"
                        fillOpacity={0.4}
                        stroke="var(--color-Month)"
                      />
                    </AreaChart>
                  </ChartContainer>
                </CardContent>
              </Card>
            ) : (
              <div className="flex-grow md:w-1/2 flex items-center justify-center">
                <Spinner />
              </div>
            )}
          </div>
          <div className="grid md:grid-cols-3 gap-5 justify-center w-full rounded-lg p-5 border">
            <div className="col-span-1 border-e-2 border-gray-400 ">
              <h1 className="text-center font-bold text-base">Topics - Category</h1>
              <div className="md:flex justify-around items-center mt-5">
                <div className="">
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
            <div className="col-span-2">
              <h1 className="text-start font-bold text-base">Top Topics</h1>
              <div>
                {GetDynamicData?.top_5_topics?.map((item, idx) => (
                  <p className="flex items-center text-base font-bold" key={idx}>
                    {`${idx + 1} - ${item}`}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
