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

// Register the necessary components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const MethodBarChart = ({ h, data: chartData }) => {
  const data = {
    labels: chartData.map((item) => item.method),
    datasets: [
      {
        label: "Value",
        data: chartData.map((item) => item.value),
        backgroundColor: "rgba(37, 99, 235, 0.8)", // blue.6
        borderColor: "rgba(37, 99, 235, 1)",
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const options = {
    indexAxis: "y", // This makes the bar chart horizontal
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Hides the legend
      },
    },
    scales: {
      x: {
        display: false, // Hides the X-axis labels (withXAxis={false})
        max: 100, // yAxisProps={{ domain: [0, 100] }} -> now x-axis
        min: 0,
      },
      y: {
        grid: {
          display: false, // Hides grid lines for a cleaner look
        },
      },
    },
  };

  return (
    <div style={{ height: h }}>
      <Bar data={data} options={options} />
    </div>
  );
};

export default MethodBarChart;