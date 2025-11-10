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
import { useEffect, useMemo, useState } from "react";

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

// Helper function to resolve CSS variable to RGB color
const resolveCSSVariable = (varName: string): string => {
  if (typeof window === 'undefined') {
    // Default fallback colors for SSR
    if (varName === '--primary') return '#07838f';
    if (varName === '--warning-500') return '#f28c09';
    return '#07838f';
  }

  // Create a test element to get the computed color value
  const testEl = document.createElement('div');
  testEl.style.backgroundColor = `var(${varName})`;
  testEl.style.position = 'absolute';
  testEl.style.visibility = 'hidden';
  testEl.style.width = '1px';
  testEl.style.height = '1px';
  document.body.appendChild(testEl);
  
  const resolvedColor = window.getComputedStyle(testEl).backgroundColor;
  document.body.removeChild(testEl);
  
  // Return RGB color which Chart.js can use, or fallback
  if (resolvedColor && resolvedColor !== 'rgba(0, 0, 0, 0)' && resolvedColor !== 'transparent') {
    return resolvedColor;
  }
  
  // Fallback colors
  return varName === '--primary' ? '#07838f' : '#f28c09';
};

const EsgBarChart = ({ miw, h, data: chartData}: EsgBarChartProps) => {
  const [primaryColor, setPrimaryColor] = useState('#07838f');
  const [warningColor, setWarningColor] = useState('#f28c09');

  useEffect(() => {
    // Resolve CSS variables to actual RGB color values
    const updateColors = () => {
      setPrimaryColor(resolveCSSVariable('--primary'));
      setWarningColor(resolveCSSVariable('--warning-500'));
    };

    // Update colors on mount with a small delay to ensure CSS is loaded
    const timeoutId = setTimeout(updateColors, 50);
    updateColors(); // Also try immediately

    // Listen for theme changes
    const observer = new MutationObserver(() => {
      updateColors();
    });

    // Observe theme changes on the root element
    if (document.documentElement) {
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme', 'class'],
      });
    }

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);

  // Memoize chart data so it updates when colors change
  const data = useMemo(() => ({
    labels: chartData.map((item) => item.category),
    datasets: [
      {
        label: "Compliance Score",
        data: chartData.map((item) => item["Compliance Score"]),
        backgroundColor: primaryColor,
      },
      {
        label: "Industry Average",
        data: chartData.map((item) => item["Industry Average"]),
        backgroundColor: warningColor, 
      },
    ],
  }), [chartData, primaryColor, warningColor]);

  const options = {
    indexAxis: "x" as const,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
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