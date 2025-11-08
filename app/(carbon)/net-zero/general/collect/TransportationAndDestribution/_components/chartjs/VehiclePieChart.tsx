"use client";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface ChartDataItem {
  label: string;
  value: number;
  color: string;
}

interface VehiclePieChartProps {
  data: ChartDataItem[]; 
}

const VehiclePieChart = ({ data }: VehiclePieChartProps) => { 
  const chartConfigData = {
    labels: data.map((item: ChartDataItem) => item.label),
    datasets: [
      {
        data: data.map((item: ChartDataItem) => item.value),
        backgroundColor: data.map((item: ChartDataItem) => item.color),
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            let label = context.label || "";
            if (label) {
              label += ": ";
            }
            if (context.parsed !== null) {
              const total = context.chart.getDatasetMeta(0).total;
              const percentage = ((context.parsed / total) * 100).toFixed(1);
              label += `${percentage}%`;
            }
            return label;
          },
        },
      },
    },
  };

  return (
    <div style={{ height: 300, width: "100%" }}>
      <Pie data={chartConfigData} options={options} />
    </div>
  );
};

export default VehiclePieChart;