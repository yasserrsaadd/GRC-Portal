import { useEffect, useRef, useState } from 'react';
import * as htmlToImage from 'html-to-image';
import { ExportIcon } from '@/public/assets/icons';
import Requests from '@/lib/api';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';



const chartConfig = {
  Low: {
    label: 'Low',
    color: 'var(--success)',
  },
  Medium: {
    label: 'Medium',
    color: 'var(--warning)',
  },
  High: {
    label: 'High',
    color: 'var(--warning-active)',
  },
  Extreme: {
    label: 'Extreme',
    color: 'var(--danger)',
  },
} satisfies ChartConfig;

const RiskByCateg = () => {
  const [categories, setCategories] = useState([]);

  const getCategories = async () => {
    try {
      const res = await Requests.S3.getRiskCategories();
      setCategories(res);
    } catch (er) {
      console.log('🚀 ~ getData ~ er:', er);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  // Convert backend data to chart format
  const chartData = categories?.map((item: any) => ({
    category: item._id,
    Low: item.risks.find((r: any) => r.level === 'Low')?.count || 0,
    Medium: item.risks.find((r: any) => r.level === 'Medium')?.count || 0,
    High: item.risks.find((r: any) => r.level === 'High')?.count || 0,
    Extreme: item.risks.find((r: any) => r.level === 'Extreme')?.count || 0,
  }));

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
          link.download = 'Risk-By-Category.png';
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
    <div className="mt-10 bg-bg-1 shadow-md rounded-2xl p-4">
      <div className="flex flex-wrap justify-between items-center mb-6">
        <h5 className="text-xl">Risk by Category</h5>

        <button
          onClick={handleExportPNG}
          className="bg-primary/15 text-primary flex justify-between items-center rounded-xl p-3 gap-2 hover:bg-primary/25 transition-colors"
        >
          <ExportIcon />
          <span className="text-sm font-bold">PNG Export</span>
        </button>
      </div>

      <div ref={chartRef}>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart data={chartData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" />
            <YAxis
              dataKey="category"
              type="category"
              width={120}
              tickLine={false}
              axisLine={false}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="Low" stackId="a" fill="var(--color-Low)" radius={[0, 0, 0, 0]} />
            <Bar dataKey="Medium" stackId="a" fill="var(--color-Medium)" radius={[0, 0, 0, 0]} />
            <Bar dataKey="High" stackId="a" fill="var(--color-High)" radius={[0, 0, 0, 0]} />
            <Bar dataKey="Extreme" stackId="a" fill="var(--color-Extreme)" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ChartContainer>
      </div>
    </div>
  );
};

export default RiskByCateg;
