import React from 'react';
import Card from './Card';
import { RecommendationsDecisionSighStartIcon } from '@/public/assets/ImageSVG';
import { useEmissionOverviewStore } from '@/lib/stores/emissionOverviewStore';
import { FaArrowDown, FaArrowUp } from 'react-icons/fa';
import AIestimationModal from './AI-estimation-modal';

const DataOverview = () => {
  const { data } = useEmissionOverviewStore();
  const netZeroData = data?.netzero_overview;

    const getArrowIcon = (percent:number) => {
    if (percent > 0) return <FaArrowUp className="text-[#70D162]" />;
    if (percent < 0) return <FaArrowDown className="text-red-500" />;
    return "";
  };
  return (
    <Card
      className="my-4 lg:my-6 lg:col-span-5 xl:col-span-5 rounded-xl  dark:bg-[#282828] "
      cardTitle="Emissions Overview"
      viewAllLink="#"
    >
      <div className="bg-white  dark:bg-[#282828] flex justify-center py-4 lg:py-5 rounded-lg">
        <AIestimationModal />
      </div>

      <div className="bg-white dark:bg-[#282828] flex w-full flex-col p-3 lg:p-4 overflow-hidden mt-3 rounded-lg shadow-md space-y-4">
        {/* Current Net Zero Overview */}
        <div className="flex flex-col items-center border-b pb-4">
          <h1 className="font-bold text-lg lg:text-xl text-center mb-4">
            Current Net Zero Overview
          </h1>
          <div className="flex flex-col sm:flex-row w-full justify-center sm:justify-between gap-4 max-w-md sm:max-w-none mx-auto">
            <div className="flex flex-col items-center">
              <p className="text-lg lg:text-2xl dark:text-white">CO2 e</p>
              <p className="font-bold text-2xl lg:text-3xl text-[#07838F] dark:text-[#70D162]">
                {netZeroData
                            ? netZeroData.difference.toLocaleString()
                            : "Loading..."}
              </p>
            </div>
            <div className="flex flex-col items-center dark:text-white">
              <p className="text-lg lg:text-2xl font-bold text-center dark:text-[#70D162]">
                From last month
              </p>
              <p className="flex flex-row items-center justify-center font-bold text-2xl lg:text-3xl text-[#70D162]">
                {netZeroData
                            ? getArrowIcon(netZeroData.percent)
                            : "Loading..."}
                <span className="ml-1">
                  {netZeroData
                              ? Math.abs(netZeroData.percent) + "%"
                              : ""}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Monthly Net Zero Target */}
        <div className="flex flex-col items-center">
          <h1 className="font-bold text-lg lg:text-xl text-center mb-4 dark:text-white">
            Monthly Net Zero Target
          </h1>
          <div className="flex flex-col sm:flex-row w-full justify-center sm:justify-between gap-4 max-w-md sm:max-w-none mx-auto">
            <div className="flex flex-col items-center">
              <p className="text-lg lg:text-2xl dark:text-white">CO2 e</p>
              <p className="font-bold text-2xl lg:text-3xl text-[#07838F] dark:text-[#70D162]">
                412,314
              </p>
            </div>
            <div className="flex flex-col items-center dark:text-white">
              <p className="text-lg lg:text-2xl font-bold text-center dark:text-[#70D162]">
                From last month
              </p>
              <p className="flex flex-row items-center justify-center font-bold text-2xl lg:text-3xl text-[#70D162]">
                <FaArrowUp />
                <span className="ml-1">34.3%</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default DataOverview;
