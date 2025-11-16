'use client';

import { Card, CardContent } from '@/components/ui/card';
import { CircleAlertIcon, DollarSignIcon, TargetIcon, TrendingUpIcon } from 'lucide-react';
import InitiativeTable from '../components/initiative-table';

export default function Overview() {
  const statuses = [
    {
      icon: <TargetIcon size={36} color='#007AFF' />,
      color: "text-info",
      title: "Total Initiatives",
      num: 3
    },
    {
      icon: <TrendingUpIcon size={36} color='#08B12D' />,
      color: "text-success",
      title: "On Track",
      num: 2
    },
    {
      icon: <CircleAlertIcon size={36} color='#EA0B0B' />,
      color: "text-danger",
      title: "Total Initiatives",
      num: 1
    },
    {
      icon: <DollarSignIcon size={36} color='#AF52DE' />,
      color: "text-[#AF52DE]",
      title: "Total Initiatives",
      num: "€475K"
    }
  ];

  return (
    <div className="gap-2 text-xl font-semibold flex flex-col w-full overflow-y-auto h-full items-center">
      <div className='w-full gap-2 grid md:grid-cols-2 xl:grid-cols-4'>
        {
          statuses.map((status, index) => (
            <Card key={index} className='border border-border-main py-0 shadow-none bg-background'>
              <CardContent className='p-6 gap-3 flex flex-col justify-start items-start'>
                <div className='w-full justify-between items-center flex'>
                  <span className="font-normal">{status.title}</span>
                  <span className="">{status.icon}</span>
                </div>
                <span className={`font-semibold text-4xl ${status.color}`}>
                  {status.num}
                </span>
              </CardContent>
            </Card>
          ))
        }
      </div>

      <div className='w-full h-full'>
        <InitiativeTable />
      </div>
    </div>
  );
}
