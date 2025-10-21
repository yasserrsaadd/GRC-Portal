'use client';
import React, { useEffect } from 'react';
import GuideModalButton from './GuideModalButton';
import Awards from './awards';
import CarbonSystemUserGuide from './emission-guide';
import { useEmissionOverviewStore } from '@/lib/stores/emissionOverviewStore';
import Loading from '@/components/loading';
import BreakdownCard from './breakdown-card';
import DataOverview from './data-overview';

const EmissionOverview = () => {
  const { data,isLoading, fetchData } = useEmissionOverviewStore();

  useEffect(() => {
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <Loading />
      </div>
    );
  }

  console.log(data)
  return (
    <>
      <div className="w-full justify-end flex items-center py-5 px-3 dark:bg-[#282828] dark:text-white ">
        <GuideModalButton buttonText="Emission Overview Guide ">
          <CarbonSystemUserGuide />
        </GuideModalButton>
      </div>
      <div className="w-full max-w-8xl mx-auto grid grid-cols-1 gap-4 lg:gap-5 lg:grid-cols-12 items-start px-2 sm:px-2">
        {/* Awards Card */}
        <Awards />

        {/* Emissions Breakdown Card*/}
        <BreakdownCard />

        {/* Emissions Overview Card */}
        <DataOverview />
      </div>
    </>
  );
};

export default EmissionOverview;
