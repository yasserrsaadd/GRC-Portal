'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type ChartConfig, ChartContainer } from '@/components/ui/chart';
import { Label, Pie, PieChart } from 'recharts';

const conformanceData = [
  { name: 'completed', value: 82, fill: '#F4A619' },
  { name: 'remaining', value: 18, fill: '#F8B021' },
];

const coverageData = [
  { name: 'completed', value: 94, fill: '#158C7F' },
  { name: 'remaining', value: 6, fill: '#29A896' },
];

const conformanceConfig = {
  completed: {
    label: 'Completed',
    color: '#F4A619',
  },
  remaining: {
    label: 'Remaining',
    color: '#F8B021',
  },
} satisfies ChartConfig;

const coverageConfig = {
  completed: {
    label: 'Completed',
    color: '#158C7F',
  },
  remaining: {
    label: 'Remaining',
    color: '#29A896',
  },
} satisfies ChartConfig;

function OverallConformance() {
  return (
    <Card className="flex flex-col border-border rounded-md bg-bg-2 shadow-none">
      <CardHeader className="items-center pb-0">
        <CardTitle className="text-primary text-2xl font-bold">Overall Conformance</CardTitle>
        <div className="flex flex-col gap-2 items-end">
          <p className="border border-border px-2 py-1 rounded-lg flex gap-1 text-text-muted min-w-[240px]">
            <span className="text-primary font-medium">Last assessed:</span>
            2025‑09‑01
          </p>
          <p className="border border-border-muted px-2 py-1 rounded-lg flex gap-1 text-text-muted min-w-[240px]">
            <span className="text-primary font-medium">Next review due:</span>
            2025‑09‑01
          </p>
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8 max-w-3xl mx-auto">
          {/* Conformance Chart */}
          <div className="flex flex-col items-center">
            <ChartContainer config={conformanceConfig} className="mx-auto h-[200px] w-full">
              <PieChart>
                <Pie
                  data={conformanceData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  strokeWidth={0}
                  outerRadius={75}
                >
                  <Label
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
                              className="fill-black dark:fill-white/80 text-3xl font-bold"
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
            <p className="text-lg font-semibold mt-4 text-text-muted">Conformance</p>
          </div>

          {/* Coverage Chart */}
          <div className="flex flex-col items-center">
            <ChartContainer config={coverageConfig} className="mx-auto h-[200px] w-full">
              <PieChart>
                <Pie
                  data={coverageData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  strokeWidth={0}
                  outerRadius={75}
                >
                  <Label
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
                              className="fill-black dark:fill-white/80 text-3xl font-bold"
                            >
                              94%
                            </tspan>
                          </text>
                        );
                      }
                    }}
                  />
                </Pie>
              </PieChart>
            </ChartContainer>
            <p className="text-lg font-semibold mt-4 text-text-muted">Coverage</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default OverallConformance;
