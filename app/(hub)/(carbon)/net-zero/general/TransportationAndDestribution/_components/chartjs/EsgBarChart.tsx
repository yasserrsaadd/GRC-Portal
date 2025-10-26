"use client";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);
interface ChartDataItem {
  category: string;
  "Compliance Score": number;
  "Industry Average": number;
}

interface EsgBarChartProps {
  miw?: number | string; 
  h: number | string;
  data: ChartDataItem[]; 
}

const EsgBarChart = ({ miw, h, data: chartData}: EsgBarChartProps) => {
  const data = {
    labels: chartData.map((item) => item.category),
    datasets: [
      {
        label: "Compliance Score",
        data: chartData.map((item) => item["Compliance Score"]),
        backgroundColor: "#07838F",
      },
      {
        label: "Industry Average",
        data: chartData.map((item) => item["Industry Average"]),
        backgroundColor: "#F4B351", 
      },
    ],
  };

  const options = {
    indexAxis: "x",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      x: {
        min: 0,
        max: 50,
      },
      y: {
        ticks: {
          autoSkip: false, 
        },
      },
    },
  };

  return (
    // We use the min-width and height props for the wrapper
    <div style={{ minWidth: miw, height: h }}>
      <Bar data={data} options={options} />
    </div>
  );
};

export default EsgBarChart;