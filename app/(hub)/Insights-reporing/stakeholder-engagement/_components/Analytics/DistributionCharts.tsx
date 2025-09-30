"use client"

import { LabelList, Pie, PieChart } from "recharts"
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
import { AnalyticsData } from "@/lib/types/stakeholder.types"

// Map distributionAnalysis to chart data for ESG Distribution
const esgChartData = (data: AnalyticsData) => [
  { name: "Environmental", value: data.distributionAnalysis.environmental, fill: "#4CAF50" },
  { name: "Social", value: data.distributionAnalysis.social, fill: "#2196F3" },
  { name: "Governance", value: data.distributionAnalysis.governance, fill: "#FF9800" },
]

// Map groupAnalysis to chart data for Stakeholder Group Distribution
const stakeholderChartData = (data: AnalyticsData) => [
  { name: "Shareholders", value: data.groupAnalysis.shareholders, fill: "#F44336" },
  { name: "Investors", value: data.groupAnalysis.investors, fill: "#9C27B0" },
  { name: "Employees", value: data.groupAnalysis.employees, fill: "#3F51B5" },
  { name: "Customers", value: data.groupAnalysis.customers, fill: "#009688" },
  { name: "Suppliers", value: data.groupAnalysis.suppliers, fill: "#FFEB3B" },
  { name: "Communities", value: data.groupAnalysis.communities, fill: "#795548" },
  { name: "Government", value: data.groupAnalysis.government, fill: "#607D8B" },
  { name: "Others", value: data.groupAnalysis.others, fill: "#E91E63" },
  { name: "Other", value: data.groupAnalysis.other, fill: "#FFC107" },
]

// Chart configuration for labels and colors
const chartConfig = {
  value: {
    label: "",
  },
  Environmental: { label: "Environmental", color: "#4CAF50" },
  Social: { label: "Social", color: "#2196F3" },
  Governance: { label: "Governance", color: "#FF9800" },
  Shareholders: { label: "Shareholders", color: "#F44336" },
  Investors: { label: "Investors", color: "#9C27B0" },
  Employees: { label: "Employees", color: "#3F51B5" },
  Customers: { label: "Customers", color: "#009688" },
  Suppliers: { label: "Suppliers", color: "#FFEB3B" },
  Communities: { label: "Communities", color: "#795548" },
  Government: { label: "Government", color: "#607D8B" },
  Others: { label: "Others", color: "#E91E63" },
  Other: { label: "Other", color: "#FFC107" },
} satisfies ChartConfig

function DistributionCharts({ data }: { data: AnalyticsData }) {
  return (
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-7">

      <div className="bg-white dark:bg-[#161616] rounded-md shadow-md">
        <Card className="flex flex-col border-0 shadow-none">
          <CardHeader className="items-center pb-0">
            <CardTitle>ESG Distribution</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 pb-0">
            <ChartContainer
              config={chartConfig}
              className="[&_.recharts-pie-label-text]:fill-foreground mx-auto aspect-square max-h-[300px] pb-0"
            >
              <PieChart>
                <ChartTooltip
                  content={<ChartTooltipContent nameKey="name" />}
                />
                <Pie
                  data={esgChartData(data)}
                  dataKey="value"
                  nameKey="name"
                  label
                >
                  <ChartLegend
                    content={<ChartLegendContent nameKey="name" />}
                    className="-translate-y-2 flex-wrap gap-2 *:basis-1/4 *:justify-center"
                  />
                  <LabelList
                    dataKey="name"
                    position="inside"
                    className="fill-foreground"
                    fontSize={12}
                  />
                </Pie>
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="bg-white dark:bg-[#161616] rounded-md shadow-md">
        <Card className="flex flex-col border-0 shadow-none">
          <CardHeader className="items-center pb-0">
            <CardTitle>Stakeholder Group Distribution</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 pb-0">
            <ChartContainer
              config={chartConfig}
              className="mx-auto  max-h-[340px]"
            >
              <PieChart className="">
                <ChartTooltip
                  content={<ChartTooltipContent nameKey="name" />} />
                <Pie
                  data={stakeholderChartData(data)}
                  dataKey="value"
                  nameKey="name"
                  className="w-full"
                />
                <ChartLegend
                  content={<ChartLegendContent nameKey="name" />}
                  className="-translate-y-2 flex-wrap gap-2 *:basis-1/4 *:justify-center"
                />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default DistributionCharts