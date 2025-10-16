'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer } from '@/components/ui/chart';
import { Label, Pie, PieChart } from 'recharts';

const chartData = [
  { name: 'completed', value: 82, fill: '#359A9B' },
  { name: 'remaining', value: 18, fill: '#E8E7EA' },
];

const chartConfig = {
  completed: {
    label: 'Completed',
    color: '#359A9B',
  },
  remaining: {
    label: 'Remaining',
    color: '#E8E7EA',
  },
} satisfies ChartConfig;

function OverallConformance() {
  return (
    <Card className="flex flex-col border-subtle rounded-md bg-[#FAFBFA] dark:bg-transparent shadow-none">
      <CardHeader className="items-center pb-0">
        <CardTitle className="text-accent text-2xl font-bold">Overall Conformance</CardTitle>
        <div className="flex flex-col gap-2 items-end">
          <p className="border border-subtle px-2 py-1 rounded-lg flex gap-1 text-secondery min-w-[240px]">
            <span className="text-accent font-medium">Last assessed:</span>
            2025‑09‑01
          </p>
          <p className="border border-subtle px-2 py-1 rounded-lg flex gap-1 text-secondery min-w-[240px]">
            <span className="text-accent font-medium">Next review due:</span>
            2025‑09‑01
          </p>
          <span></span>
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-6">
        <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[250px]">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              strokeWidth={0}
              outerRadius={90}
            >
              <Label
                className="text-white"
                content={({ viewBox }) => {
                  if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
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
                          className="fill-black dark:fill-white text-3xl font-bold"
                        >
                          82%
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="text-center mt-4">
          <p className="text-md text-muted-foreground font-medium">
            Assessed: <span className="text-muted">20/52 (82%)</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default OverallConformance;
