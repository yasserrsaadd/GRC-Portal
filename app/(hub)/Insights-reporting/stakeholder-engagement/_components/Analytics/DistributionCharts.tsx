'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    type ChartConfig,
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from '@/components/ui/chart';
import type { AnalyticsData } from '@/lib/types/stakeholder.types';
import { LabelList, Pie, PieChart } from 'recharts';

// Map distributionAnalysis to chart data for ESG Distribution
const esgChartData = (data: AnalyticsData) => [
  { name: 'Environmental', value: data.distributionAnalysis.environmental, fill: 'var(--chart-1)' },
  { name: 'Social', value: data.distributionAnalysis.social, fill: 'var(--chart-2)' },
  { name: 'Governance', value: data.distributionAnalysis.governance, fill: 'var(--chart-3)' },
];

// Map groupAnalysis to chart data for Stakeholder Group Distribution
const stakeholderChartData = (data: AnalyticsData) => [
  { name: 'Shareholders', value: data.groupAnalysis.shareholders, fill: 'var(--chart-4)' },
  { name: 'Investors', value: data.groupAnalysis.investors, fill: 'var(--chart-5)' },
  { name: 'Employees', value: data.groupAnalysis.employees, fill: 'var(--chart-7)' },
  { name: 'Customers', value: data.groupAnalysis.customers, fill: 'var(--chart-6)' },
  { name: 'Suppliers', value: data.groupAnalysis.suppliers, fill: 'var(--chart-10)' },
  { name: 'Communities', value: data.groupAnalysis.communities, fill: 'var(--chart-8)' },
  { name: 'Government', value: data.groupAnalysis.government, fill: 'var(--chart-8)' },
  { name: 'Others', value: data.groupAnalysis.others, fill: 'var(--chart-9)' },
  { name: 'Other', value: data.groupAnalysis.other, fill: 'var(--chart-10)' },
];

// Chart configuration for labels and colors
const chartConfig = {
  value: {
    label: '',
  },
  Environmental: { label: 'Environmental', color: 'var(--chart-1)' },
  Social: { label: 'Social', color: 'var(--chart-2)' },
  Governance: { label: 'Governance', color: 'var(--chart-3)' },
  Shareholders: { label: 'Shareholders', color: 'var(--chart-4)' },
  Investors: { label: 'Investors', color: 'var(--chart-5)' },
  Employees: { label: 'Employees', color: 'var(--chart-7)' },
  Customers: { label: 'Customers', color: 'var(--chart-6)' },
  Suppliers: { label: 'Suppliers', color: 'var(--chart-10)' },
  Communities: { label: 'Communities', color: 'var(--chart-8)' },
  Government: { label: 'Government', color: 'var(--chart-8)' },
  Others: { label: 'Others', color: 'var(--chart-9)' },
  Other: { label: 'Other', color: 'var(--chart-10)' },
} satisfies ChartConfig;

function DistributionCharts({ data }: { data: AnalyticsData }) {
  return (
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-7">
      <div className="bg-white dark:bg-bg-2 rounded-md shadow-md">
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
                <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
                <Pie data={esgChartData(data)} dataKey="value" nameKey="name" label>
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

      <div className="bg-white dark:bg-bg-2 rounded-md shadow-md">
        <Card className="flex flex-col border-0 shadow-none">
          <CardHeader className="items-center pb-0">
            <CardTitle>Stakeholder Group Distribution</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 pb-0">
            <ChartContainer config={chartConfig} className="mx-auto  max-h-[340px]">
              <PieChart className="">
                <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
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
  );
}

export default DistributionCharts;
