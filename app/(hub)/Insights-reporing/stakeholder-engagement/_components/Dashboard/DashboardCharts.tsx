"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

export const description = "A multiple bar chart"

const chartData = [

  { month: "June", total: 214, closed: 140 },
  { month: "June", total: 214, closed: 140 },
  { month: "June", total: 214, closed: 140 },
]

const chartConfig = {
  total: {
    label: "Total",
    color: "#25E7A1",
  },
  closed: {
    label: "Closed",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

function DashboardCharts() {
  return (
    <div className='mt-8 bg-white dark:bg-[#161616] rounded-md shadow-md'>
      <Card className="border-0 shadow-none h-[300px]">
        <CardHeader>
          <CardTitle>Total Interactions</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ChartContainer config={chartConfig} className="w-full h-[220px]">
            <BarChart accessibilityLayer data={chartData} height={300}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dashed" />}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="total" fill="#25E7A1" radius={4} />
              <Bar dataKey="closed" fill="#00C0A9" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

    </div>
  )
}

export default DashboardCharts
