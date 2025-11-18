import type { ChartConfig } from '@/components/ui/chart';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { useEmissionOverviewStore } from '@/lib/stores/emissionOverviewStore';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import Card from './Card';
import SelectionEmissionDate from './select-emission-date';

interface ChartDataEntry {
  month: string;
  [key: string]: number | string;
}

interface SourceData {
  asset: string;
  monthly_emissions: Record<string, number>;
}
const greenShades = [
  '#dcfce7',
  '#bbf7d0',
  '#86efac',
  '#4ade80',
  '#22c55e',
  '#16a34a',
  '#15803d',
  '#166534',
  '#14532d',
  '#052e16',
];
const BreakdownCard = () => {
  const [barData, setBarData] = useState<ChartDataEntry[]>([]);
  const { data, selectedDates } = useEmissionOverviewStore();

  // for transform data
  const transformChartData = useCallback(
    (sources: SourceData[] = [], selectedDates: string[] = []) => {
      if (!sources || !selectedDates.length) return;

      const transformedData = selectedDates.map((date) => {
        const entry: ChartDataEntry = { month: date };
        sources.forEach(({ asset, monthly_emissions }) => {
          entry[asset] = monthly_emissions[date] || 0; // Default to 0 if missing
        });
        return entry;
      });

      setBarData(transformedData);
    },
    [],
  );

  useEffect(() => {
    if (data?.sources_breakdown) {
      const allDates = Array.from(
        new Set(data.sources_breakdown.flatMap((asset) => Object.keys(asset.monthly_emissions))),
      );
      transformChartData(data.sources_breakdown, allDates.slice(0, 2));
    }
  }, [data, transformChartData]);

  const assetNames =
    barData.length > 0 ? Object.keys(barData[0]).filter((key) => key !== 'month') : [];

  // Create chart config for shadcn charts
  const chartConfig = useMemo(() => {
    const config: ChartConfig = {};
    assetNames.forEach((name, index) => {
      config[name] = {
        label: name,
        color: greenShades[index % greenShades.length],
      };
    });
    return config;
  }, [assetNames]);

  useEffect(() => {
    if (selectedDates.length && data?.sources_breakdown) {
      transformChartData(data.sources_breakdown, selectedDates);
    } else if (data && selectedDates.length === 0) {
      const allDates = Array.from(
        new Set(data.sources_breakdown.flatMap((asset) => Object.keys(asset.monthly_emissions))),
      );
      transformChartData(data?.sources_breakdown, allDates.slice(0, 2));
    }
  }, [selectedDates, data, transformChartData]);
  return (
    <Card
      className="my-4 lg:my-6 bg-card shadow-md lg:col-span-7 xl:col-span-7 rounded-xl w-ful"
      cardTitle="Emissions Breakdown"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 px-4 mb-4">
        <h3 className="text-base lg:text-lg font-semibold text-foreground">Emission Data</h3>
        <SelectionEmissionDate />
      </div>

      <div className="flex flex-col xl:flex-row gap-4 w-full">
        {/* Chart Section */}
        <div className="flex-1 min-w-0 flex justify-center">
          {barData.length > 0 ? (
            <div className="w-full h-[400px]">
              <ChartContainer config={chartConfig} className="w-full h-full">
                <BarChart data={barData} margin={{ top: 20, right: 20, bottom: 20, left: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: 'hsl(var(--info))' }}
                    className="text-xs"
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: 'hsl(var(--info))' }}
                    className="text-xs"
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  {assetNames.map((name, index) => (
                    <Bar
                      key={name}
                      dataKey={name}
                      stackId="emissions"
                      fill={greenShades[index % greenShades.length]}
                      radius={index === assetNames.length - 1 ? [4, 4, 0, 0] : [0, 0, 0, 0]}
                    />
                  ))}
                </BarChart>
              </ChartContainer>
            </div>
          ) : (
            <p className="text-center text-muted-foreground">No data available</p>
          )}
        </div>

        {/* Legend Section */}
        <div className="xl:w-1/4 xl:min-w-[200px] flex flex-col justify-start items-center xl:items-start">
          <h4 className="text-base lg:text-lg font-bold mb-3 text-center xl:text-left">Assets</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2 w-full justify-items-center xl:justify-items-start max-h-[350px] overflow-auto">
            {barData.length > 0 &&
              Object.keys(barData[0])
                .filter((key) => key !== 'month')
                .map((name, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 justify-center xl:justify-start"
                  >
                    <span
                      className="inline-block w-3 h-3 lg:w-4 lg:h-4 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor: greenShades[index % greenShades.length],
                      }}
                    ></span>
                    <span className="text-xs lg:text-sm truncate text-center xl:text-left text-wrap">
                      {name}
                    </span>
                  </div>
                ))}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default BreakdownCard;
