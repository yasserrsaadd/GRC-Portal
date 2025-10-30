import { useEffect, useRef, useState } from 'react';
import Requests from '@/lib/api';
import { ExportIcon } from '@/public/assets/icons';
import * as htmlToImage from 'html-to-image';
import { Spinner } from '@/components/ui/spinner';
import { Pie, PieChart, Cell } from 'recharts';
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';

const chartConfig = {
  'High Impact': {
    label: 'High Impact',
    color: 'var(--chart-6)', // Teal/Cyan
  },
  'Medium Impact': {
    label: 'Medium Impact',
    color: 'var(--chart-3)', // Orange
  },
  'Low Impact': {
    label: 'Low Impact',
    color: 'var(--border)', // Gray
  },
  'Overdue Actions': {
    label: 'Overdue Actions',
    color: 'var(--chart-4)', // Red
  },
} satisfies ChartConfig;

const OpenIssues = () => {
  const [chartData, setchartData] = useState<any>([]);

  const [loading, setloading] = useState(false);

  const getData = async () => {
    setloading(true);
    try {
      const res: IFindingChart = await Requests.S3.getFindingsChart();
      console.log(res)
      const data = [
        { name: 'High Impact', value: res.high, fill: 'var(--color-High Impact)' },
        { name: 'Medium Impact', value: res.medium, fill: 'var(--color-Medium Impact)' },
        { name: 'Low Impact', value: res.low, fill: 'var(--color-Low Impact)' },
        { name: 'Overdue Actions', value: res.overdueActions, fill: 'var(--color-Overdue Actions)' },
      ];
      setchartData(data);
    } catch (er) {
      console.log('🚀 ~ getData ~ er:', er);
    }
    setloading(false);
  };

  useEffect(() => {
    getData();
  }, []);

  const chartRef = useRef(null);

  const handleExportPNG = () => {
    if (chartRef.current) {
      const element = chartRef.current as HTMLElement;

      htmlToImage
        .toPng(element, {
          quality: 0.95,
          pixelRatio: 2,
          backgroundColor: '#f5f5f5',
          width: element.scrollWidth,
          height: element.scrollHeight,
        })
        .then((dataUrl) => {
          const link = document.createElement('a');
          link.href = dataUrl;
          link.download = 'Open-Issues.png';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        })
        .catch((error) => {
          console.error('Error exporting PNG:', error);
          alert('Failed to export PNG. Please try again.');
        });
    }
  };
  return (
    <div className="bg-bg-1 shadow-md rounded-2xl p-4">
      <div className="flex flex-wrap justify-between items-center mb-6">
        <h5 className="text-xl">Open Issues</h5>

        <button
          onClick={handleExportPNG}
          className="bg-primary/15 text-primary flex justify-between items-center rounded-xl p-3 gap-2 hover:bg-primary/25 transition-colors"
        >
          <ExportIcon />
          <span className="text-sm font-bold">PNG Export</span>
        </button>
      </div>

      <div ref={chartRef}>
        {loading ? (
          <div className="flex items-center justify-center h-[300px]">
            <Spinner />
          </div>
        ) : (
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
              >
                {chartData.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <ChartLegend content={<ChartLegendContent />} />
            </PieChart>
          </ChartContainer>
        )}
      </div>
    </div>
  );
};

export default OpenIssues;
