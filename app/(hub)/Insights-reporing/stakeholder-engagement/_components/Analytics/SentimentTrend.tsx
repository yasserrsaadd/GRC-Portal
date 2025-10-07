"use client"

import { CartesianGrid, Line, LineChart, XAxis } from "recharts"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { month: "January", sentiment: 0.60 },
  { month: "February", sentiment: 0.65 },
  { month: "March", sentiment: 0.70 },
  { month: "April", sentiment: 0.55 },
  { month: "May", sentiment: 0.62 },
  { month: "June", sentiment: 0.68 },
  { month: "July", sentiment: 0.72 },
  { month: "August", sentiment: 0.67 },
  { month: "September", sentiment: 0.64 },
  { month: "October", sentiment: 0.69 },
  { month: "November", sentiment: 0.71 },
  { month: "December", sentiment: 0.66 },
]

const chartConfig = {
  sentiment: {
    label: "Sentiment",
    color: "#3B82F6",
  },
} satisfies ChartConfig

function SentimentTrend() {
  return (
    <div className="mt-8 bg-white dark:bg-[#161616] rounded-md shadow-md">
      <Card className="border-0 shadow-none h-[300px]">
        <CardHeader>
          <CardTitle>Sentiment Trend Over Time</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ChartContainer config={chartConfig} className="w-full h-[220px]">
            <LineChart
              accessibilityLayer
              data={chartData}
              margin={{
                left: 12,
                right: 12,
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Line
                dataKey="sentiment"
                type="natural"
                stroke="var(--color-sentiment)"
                strokeWidth={2}
                dot={{
                  fill: "#3B82F6",
                }}
                activeDot={{
                  r: 6,
                }}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}

export default SentimentTrend