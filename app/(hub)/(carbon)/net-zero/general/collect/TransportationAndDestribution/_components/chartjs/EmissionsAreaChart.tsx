"use client";
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler // <-- Register Filler plugin
);

import type { ChartData, ChartOptions } from 'chart.js';

interface EmissionsAreaChartProps {
  h: number;
  data: ChartData<'line', number[], string>;
}

const EmissionsAreaChart: React.FC<EmissionsAreaChartProps> = ({ h, data: chartData }) => {
  // Defensive access: guard against missing/empty datasets
  const dataset0 = chartData?.datasets && chartData.datasets.length > 0
    ? chartData.datasets[0]
    : { label: "", data: [] as number[] };

  const data: ChartData<'line', number[], string> = {
    labels: chartData?.labels ?? [],
    datasets: [
      {
        label: dataset0?.label ?? "",
        data: (dataset0?.data as number[]) ?? [],
        borderColor: "rgb(79, 70, 229)", // indigo.6
        backgroundColor: "rgba(79, 70, 229, 0.5)", // indigo.6 with opacity
        fill: true, // This makes it an area chart
        tension: 0.3, // Makes the line smooth
      },
    ],
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'left' as const,
      },
    },
    scales: {
      y: {
        stacked: false,
      },
    },
  };

  return (
    <div style={{ height: h }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default EmissionsAreaChart;