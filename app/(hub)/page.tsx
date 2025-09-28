'use client';
import CoreView from "@/components/LaunchPad/Views/CoreView";
import DataFoundationView from "@/components/LaunchPad/Views/DataFoundationView";
import InsightsHubView from "@/components/LaunchPad/Views/InsightsHubView";
import KnowledgeHubView from "@/components/LaunchPad/Views/KnowledgeHubView";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import React from "react";

const tabs = ['Core', 'Insights', 'Data', 'Knowledge'];

const Page = () => {
  const searchParams = useSearchParams();
  const query = searchParams.get("tab");

  return (
    <div className='bg-page text-1 text-xl h-full px-10'>
      <div className="inline-flex gap-3 bg-brand-light border-2 border-strong rounded-full p-2 px-3">
        {tabs.map((tab) => (
          <Link href={`/?tab=${tab}`}
            key={tab}
            className={` ${query == tab ? 'bg-page':''} p-2 rounded-xl text-sm font-medium transition-all duration-200 ease-in-out`}
          >
            {tab}
          </Link>
        ))}
      </div>

      {
        (query === 'Core' || query === null) && <CoreView />
      }

      {
        query === 'Insights'  && <InsightsHubView />
      }

      {
        query === 'Data'  && <DataFoundationView  />
      }
      {
        query === 'Knowledge'  && <KnowledgeHubView  />
      }


    </div>
  );
};

export default Page;
