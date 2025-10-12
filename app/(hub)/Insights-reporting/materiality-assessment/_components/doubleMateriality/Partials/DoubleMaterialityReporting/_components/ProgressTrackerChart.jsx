"use client"

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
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
import { Spinner } from "@/components/ui/spinner";

export default function ProgressTrackerChart({ lineData }) {
  // Chart configuration for Recharts
  const areaChartConfig = {
    Month: {
      label: "Month",
      color: "#2563eb",
    },
  };

  if (!lineData?.length) {
    return (
      <div className="flex-grow md:w-1/2 flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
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
  );
}