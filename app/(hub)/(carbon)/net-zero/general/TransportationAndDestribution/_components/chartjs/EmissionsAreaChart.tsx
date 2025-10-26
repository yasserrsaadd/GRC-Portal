"use client";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler, // <-- Import Filler plugin
} from "chart.js";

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

const EmissionsAreaChart = ({ h, data: chartData }) => {
  const data = {
    labels: chartData.map((item) => item.date),
    datasets: [
      {
        label: "Apples", // From your original series
        data: chartData.map((item) => item.Apples),
        borderColor: "rgb(79, 70, 229)", // indigo.6
        backgroundColor: "rgba(79, 70, 229, 0.5)", // indigo.6 with opacity
        fill: true, // This makes it an area chart
        tension: 0.3, // Makes the line smooth
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      y: {
        stacked: true, // From your original type="stacked"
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