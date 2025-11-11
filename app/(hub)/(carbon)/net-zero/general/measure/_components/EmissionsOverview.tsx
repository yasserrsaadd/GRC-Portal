"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useNetZeroStore } from "@/lib/stores/netZeroStore";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { Spinner } from "@/components/ui/spinner";
import { formatNumber } from "@/lib/utils/formatNumber";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Title,
  Tooltip,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

interface EmissionsOverViewProps {
  setTotalEmissionsValue: (value: number) => void;
  activeTab: string;
  // Remove unused props that were causing type errors
}

const SCOPE_COLORS = {
  "Scope 1": "#77C1EB",
  "Scope 2": "#d4910f",
  "Scope 3": "#85D37E",
};

const TOP_EMISSION_COLORS = ["#29919B", "#70D162", "#D4E9EB"];


export default function EmissionsOverView({
  setTotalEmissionsValue,
  activeTab,
}: EmissionsOverViewProps) {
  const { t } = useTranslation();

  const emissionsOverview = useNetZeroStore((state) => state.emissionsOverview);
  const totalEmissions = useNetZeroStore((state) => state.totalEmissions);
  const isLoadingEmissionsOverview = useNetZeroStore((state) => state.isLoadingEmissionsOverview);
  const fetchEmissionsOverview = useNetZeroStore((state) => state.fetchEmissionsOverview);

  const { top_locations = [], top_scopes = [] } = ((emissionsOverview ?? {}) as Record<string, any>);

  const topThreeLocations =
    top_locations && [...top_locations].sort((a, b) => b.emission - a.emission);

  useEffect(() => {
    if (activeTab === "emissions-overview") {
      fetchEmissionsOverview();
    }
  }, [fetchEmissionsOverview, activeTab]);

  useEffect(() => {
    if (totalEmissions !== null) {
      setTotalEmissionsValue(totalEmissions);
    }
  }, [totalEmissions, setTotalEmissionsValue]);

  const getScopeValue = (scope: string) =>
    (emissionsOverview?.scope_breakdown?.[scope] || 0) / 1000;

  const scopeSeries = [
    { name: "Scope 1", color: SCOPE_COLORS["Scope 1"] },
    { name: "Scope 2", color: SCOPE_COLORS["Scope 2"] },
    { name: "Scope 3", color: SCOPE_COLORS["Scope 3"] },
  ];

  const scopeBarData = [
    {
      month: " ",
      "Scope 1": getScopeValue("Scope 1"),
      "Scope 2": getScopeValue("Scope 2"),
      "Scope 3": getScopeValue("Scope 3"),
    },
  ];

  const scopeDonutData = top_scopes.map((scope: any, index: number) => ({
    label: scope.scope,
    value: scope.percent,
    color: TOP_EMISSION_COLORS[index % TOP_EMISSION_COLORS.length],
  }));

  const locationDonutData = topThreeLocations
    .slice(0, 3)
    .map((location: any, index: number) => ({
      label: location.location,
      value: location.percent,
      color: TOP_EMISSION_COLORS[index % TOP_EMISSION_COLORS.length],
    }));

  return (
    <>
      <div className="relative grid grid-cols-1 mb-5 lg:grid-cols-3 gap-y-12 lg:gap-10 text-start font-inter">
        <div className="col-span-2 font-inter Understand-Scope-Breakdown relative">
          <h5 className="font-semibold">
            {t("Scope Breakdown")}{" "}
            <small className="text-nowrap">(T CO2e)</small>
          </h5>
          <Card className="mt-3 h-[150px] bg-gray-100 border-neutral-300 shadow-md dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
            <CardContent className="my-1 py-5 flex flex-col justify-center gap-y-4 h-full">
              {isLoadingEmissionsOverview ? (
                <div className="absolute inset-0 flex items-center justify-center bg-secondary-primary-lite/20 rounded-lg z-10">
                  <Spinner />
                </div>
              ) : (
                <>
                  <div className="items-center justify-start gap-3 md:flex">
                    {scopeSeries.map(({ name, color }) => (
                      <div key={name} className="flex items-center justify-start">
                        <div className="flex items-center justify-start me-2">
                          <p
                            className={"h-5 w-5 rounded-xl me-1"}
                            style={{ backgroundColor: color }}
                          ></p>
                          <p className="font-semibold">{t(name)}</p>
                        </div>
                        <p className="font-medium">
                          {formatNumber(getScopeValue(name))}
                        </p>
                      </div>
                    ))}
                  </div>
                  <ScopeBreakdownBarChart
                    h={50}
                    barData={scopeBarData}
                    series={scopeSeries}
                  />
                </>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="col-span-1 font-inter Review-Total-Absolute-Emissions">
          <h5 className="font-semibold">{t("Total Absolute Emissions")}</h5>
          <Card className="mt-3 h-[150px] bg-gray-100 border-neutral-300  shadow-md dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)]">
            <CardContent className="p-5 flex flex-col justify-center h-full">
              {isLoadingEmissionsOverview ? (
                <div className="flex items-center justify-center h-full">
                  <Spinner />
                </div>
              ) : (
                <h1 className="text-2xl font-bold text-primary">
                  {formatNumber((totalEmissions || 0) / 1000)}{" "}
                  <small className="text-nowrap text-sm text-black">(T CO2e)</small>
                </h1>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card className="my-6 shadow-md bg-gray-100 border-neutral-300 dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] rounded-xl Analyze-Top-Emissions-by-Scope">
          <CardHeader>
            <CardTitle className="text-lg">
              {t("Top Emissions by Scope")}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-10 pb-6 relative">
            {isLoadingEmissionsOverview ? (
              <div className="absolute inset-0 flex items-center justify-center bg-secondary-primary-lite/20 rounded-lg z-10">
                <Spinner />
              </div>
            ) : (
              <div className="flex flex-row justify-between items-center overflow-hidden">
                <ul className="flex flex-col gap-8 list-none w-1/3">
                  {scopeDonutData.map((scope: any) => (
                    <li
                      key={scope.label}
                      className="flex flex-col relative pl-6 before:absolute before:left-0 before:top-2 before:w-3 before:h-3 before:rounded-full"
                      style={{ "::before": { backgroundColor: scope.color } } as React.CSSProperties}
                    >
                      {scope.label}{" "}
                      <span className="font-bold text-xl text-primary">
                        {scope.value.toFixed(2)}%
                      </span>
                    </li>
                  ))}
                </ul>
                <EmissionsDonutChart data={scopeDonutData} size={200} />
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="my-6 shadow-md bg-gray-100 border-neutral-300  dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] rounded-xl Analyze-Top-Emissions-by-Location">
          <CardHeader>
            <CardTitle className="text-lg">
              {t("Top Emissions by Locations")}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-10 pb-6 relative">
            {isLoadingEmissionsOverview ? (
              <div className="absolute inset-0 flex items-center justify-center bg-secondary-primary-lite/20 rounded-lg z-10">
                <Spinner />
              </div>
            ) : (
              <div className="flex flex-row justify-between items-center overflow-hidden">
                <ul className="flex flex-col gap-8 list-none w-1/3">
                  {locationDonutData.map((location: any) => (
                    <li
                      key={location.label}
                      className="flex flex-col relative pl-6 before:absolute before:left-0 before:top-2 before:w-3 before:h-3 before:rounded-full"
                      style={{ "::before": { backgroundColor: location.color } } as React.CSSProperties}
                    >
                      {location.label}{" "}
                      <span className="font-bold text-xl text-primary">
                        {location.value.toFixed(2)}%
                      </span>
                    </li>
                  ))}
                </ul>
                <EmissionsDonutChart data={locationDonutData} size={200} />
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

interface BarDataSeries {
  name: string;
  color: string;
}

interface BarDataItem {
  month: string;
  [key: string]: any; // Allows for 'Scope 1', 'Scope 2', etc.
}

interface ScopeBreakdownBarChartProps {
  h: number;
  barData: BarDataItem[];
  series: BarDataSeries[];
}

const ScopeBreakdownBarChart: React.FC<ScopeBreakdownBarChartProps> = ({
  h,
  barData,
  series,
}) => {
  const data = {
    labels: barData.map((d) => d.month),
    datasets: series.map((s) => ({
      label: s.name,
      data: barData.map((d) => d[s.name]),
      backgroundColor: s.color,
      stack: "stack1", // This creates the stacked effect
    })),
  };

  const options = {
    indexAxis: "y" as const, // This makes the bar chart horizontal
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Hides the legend
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      x: {
        display: false, // Hides X-axis
        stacked: true,
      },
      y: {
        display: false, // Hides Y-axis
        stacked: true,
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div style={{ height: h, width: "100%" }}>
      <Bar data={data} options={options} />
    </div>
  );
};

interface ChartDataItem {
  label: string;
  value: number;
  color: string;
}

interface EmissionsDonutChartProps {
  data: ChartDataItem[];
  size: number;
}

const EmissionsDonutChart: React.FC<EmissionsDonutChartProps> = ({
  data,
  size,
}) => {
  const chartConfigData = {
    labels: data.map((item) => item.label),
    datasets: [
      {
        data: data.map((item) => item.value),
        backgroundColor: data.map((item) => item.color),
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "60%", // This makes it a Donut chart (Pie is 0%)
    plugins: {
      legend: {
        display: false, // Legend is handled by the parent component (the <ul>)
      },
      tooltip: {
        callbacks: {
          // This formats the tooltip to show "Label: 12.3%"
          label: function (context: any) {
            let label = context.label || "";
            if (label) {
              label += ": ";
            }
            if (context.parsed !== null) {
              label += `${context.parsed.toFixed(2)}%`;
            }
            return label;
          },
        },
      },
    },
  };

  return (
    <div style={{ height: size, width: size, position: "relative" }}>
      <Doughnut data={chartConfigData} options={options} />
    </div>
  );
};

