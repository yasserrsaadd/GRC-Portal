"use client"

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
import { Label, Pie, PieChart } from "recharts";

export default function ReadinessScoreChart({ GetDynamicData }) {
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

  return (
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
                          className="fill-foreground dark:fill-white text-3xl font-bold"
                        >
                          {GetDynamicData?.overall_score || 0}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground dark:fill-white"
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
  );
}