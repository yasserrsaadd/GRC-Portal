import { calcMyMethod, esgData, statusItems, totalEmission, vehicleType } from "@/lib/constants";
import EmissionsAreaChart from "../chartjs/EmissionsAreaChart";
import EsgBarChart from "../chartjs/EsgBarChart";
import MethodBarChart from "../chartjs/MethodBarChart";
import VehiclePieChart from "../chartjs/VehiclePieChart";
import DetailedTransactionTable from "./DetailedTransactionTable";
import type { ChartData } from 'chart.js';

// Transform totalEmission to ChartData format
const transformTotalEmission = (data: typeof totalEmission): ChartData<'line', number[], string> => {
  const labels = data.map(item => item.date);
  const applesData = data.map(item => item.Apples);
  const orangesData = data.map(item => item.Oranges);
  const tomatoesData = data.map(item => item.Tomatoes);

  return {
    labels,
    datasets: [
      {
        label: "Apples",
        data: applesData,
      },
      {
        label: "Oranges",
        data: orangesData,
      },
      {
        label: "Tomatoes",
        data: tomatoesData,
      },
    ],
  };
};

const UpstreamAnalytics = () => {
  return (
    <div>
      <div className="dark:bg-[var(--bg-elevated)] border-2 border-neutral-300 grid grid-cols-1 md:grid-cols-3 rounded-xl bg-white">
        {/* Card 1: Total Emissions */}
        <div className="border-r-2 border-neutral-300 rounded-l-xl p-4 flex flex-col">
          <span className="text-lg text-gray-500 mb-2">Total Emissions</span>
          <div className="flex items-center">
            <span className="text-3xl font-bold text-primary mr-2">2</span>
            <span className="text-xs text-success mt-2">
              3% from last month
            </span>
          </div>
        </div>
        {/* Card 2: Emissions per ton-mile */}
        <div className="border-r-2 border-neutral-300 p-4 flex flex-col">
          <span className="text-lg text-gray-500 mb-2">
            Emissions per ton-mile
          </span>
          <div className="flex items-center">
            <span className="text-3xl font-bold text-primary mr-2">6</span>
            <span className="text-xs text-success mt-2">
              3% from last month
            </span>
          </div>
        </div>
        {/* Card 3: Fuel efficiency by type */}
        <div className=" rounded-r-xl p-4 flex flex-col">
          <span className="text-lg text-gray-500 mb-2">
            Fuel efficiency by type
          </span>
          <div className="flex items-center">
            <span className="text-3xl font-bold text-primary mr-2">6</span>
            <span className="text-xs text-red-500 mt-2">
              3% from last month
            </span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 mt-10">
        <div>
          {/* --- REPLACED --- */}
          <MethodBarChart h={300} data={calcMyMethod} />
          {/* Your original legend remains unchanged */}
          <div className="flex items-center justify-center mt-4">
            <span
              className="inline-block w-3 h-3 rounded-sm mr-2"
              style={{ backgroundColor: "rgba(37, 99, 235, 1)" }}
            ></span>
            <span className="text-gray-600 text-base font-normal">Method</span>
          </div>
        </div>

        <div className="flex col-span-2 justify-center items-center flex-col">
          <VehiclePieChart data={vehicleType} />
          <div className="flex flex-wrap gap-6 items-center justify-center py-4">
            {statusItems.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${item.color}`}></span>
                <span className="text-gray-700 text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 dark:bg-[var(--bg-elevated)] dark:border-neutral-700 bg-white border-2 border-neutral-300 rounded-xl p-2">
        <h5 className="mb-10 font-bold text-lg">
          Total emissions over 12 months
        </h5>
        <EmissionsAreaChart h={300} data={transformTotalEmission(totalEmission)} />
      </div>

      <div className="mt-10 dark:bg-[var(--bg-elevated)] dark:border-neutral-700 bg-white border-2 rounded-xl p-2  border-neutral-300 overflow-x-auto">
        <h5 className="mb-10 font-bold text-lg">
          Cost vs. Emissions Tradeoffs
        </h5>
        <EsgBarChart miw={1200} h={400} data={esgData} />
      </div>

      <div className="mt-10 dark:bg-[var(--bg-elevated)] dark:border-neutral-700 bg-white border-2 border-neutral-300 rounded-xl p-2">
        <DetailedTransactionTable />
      </div>
    </div>
  );
};

export default UpstreamAnalytics;