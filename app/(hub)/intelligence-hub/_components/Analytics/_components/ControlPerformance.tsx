'use client'
import type { ChartConfig } from '@/components/ui/chart';
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Spinner } from '@/components/ui/spinner';
import Requests from '@/lib/api';
import { ExportIcon } from '@/public/assets/icons';
import * as htmlToImage from 'html-to-image';
import { useEffect, useRef, useState } from 'react';
import { Cell, Pie, PieChart } from 'recharts';

const chartConfig = {
  Effective: {
    label: 'Effective',
    color: 'var(--success)',
  },
  'Partially Effective': {
    label: 'Partially Effective',
    color: 'var(--success-muted)',
  },
  Ineffective: {
    label: 'Ineffective',
    color: 'var(--warning)',
  },
  'Under Review': {
    label: 'Under Review',
    color: 'var(--info)',
  },
  'Overdue Testing': {
    label: 'Overdue Testing',
    color: 'var(--danger)',
  },
} satisfies ChartConfig;

const ControlPerformance = () => {
  const [chartData, setchartData] = useState<any>([]);

  const [loading, setloading] = useState(false);

  const getData = async () => {
    setloading(true);
    try {
      const res = await Requests.S3.getAuditConrollerChart();
      const data = [
        { name: 'Effective', value: res.effectiveNum, fill: 'var(--chart-1)' },
        { name: 'Partially Effective', value: res.partiallyEffectiveNum, fill: 'oklch(from var(--chart-1) l c h / 0.5)' },
        { name: 'Ineffective', value: res.ineffectiveNum, fill: 'var(--chart-3)' },
        { name: 'Under Review', value: res.underReviewNum || 0, fill: 'var(--chart-2)' },
        { name: 'Overdue Testing', value: res.overDueNum, fill: 'var(--chart-4)' },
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
          link.download = 'Control-Performance.png';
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
  const totalValue = chartData.reduce((acc: number, item: any) => acc + item.value, 0);

  return (
    <div className="bg-bg-1 shadow-md rounded-2xl p-4">
      <div className="flex flex-wrap justify-between items-center mb-6">
        <h5 className="text-xl">Control Performance</h5>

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

export default ControlPerformance;
