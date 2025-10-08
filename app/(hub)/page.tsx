'use client';

import CoreView from "@/components/LaunchPad/Views/CoreView";
import DataFoundationView from "@/components/LaunchPad/Views/DataFoundationView";
import InsightsHubView from "@/components/LaunchPad/Views/InsightsHubView";
import KnowledgeHubView from "@/components/LaunchPad/Views/KnowledgeHubView";
import config from "@/config";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

export const dynamic = 'force-dynamic'; // avoid SSG timeout on this route

const Page = () => {
  const searchParams = useSearchParams();
  const query = searchParams.get("tab");
  console.log(config);
  return (
    <div className='bg-page text-1 text-xl h-full px-10'>
      {(query === 'Core' || query === null) && <CoreView />}
      {query === 'Insights' && <InsightsHubView />}
      {query === 'Data' && <DataFoundationView />}
      {query === 'Knowledge' && <KnowledgeHubView />}
    </div>
  );
};

const HomePage = () => {

  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    }>
      <Page />
    </Suspense>
  )
}

export default HomePage;
