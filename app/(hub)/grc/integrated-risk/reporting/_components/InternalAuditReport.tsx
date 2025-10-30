'use client';

import { useRouter } from 'next/navigation';
import { AiOutlineSearch } from "react-icons/ai";
import { BiFile } from "react-icons/bi";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function InternalAuditReport() {
  const router = useRouter();

  const audits = [
    { name: 'Q4 2024 Procurement Audit', status: 'Final', statusColor: 'bg-green-100 px-2 rounded-full text-green-700 dark:text-green-400', date: '2024-12-15' },
    { name: 'IT Security Assessment', status: 'Draft', statusColor: 'bg-orange-100 px-2 rounded-full text-orange-700 dark:text-orange-400', date: '2024-11-20' },
  ];

  const handleNavigateToConfig = () => {
    router.push('/grc/integrated-risk/reporting/configure-audit');
  };

  return (
    <Card className="bg-[#FFF8E7] dark:from-orange-950/20 dark:to-amber-950/20 border-[#E69F00] dark:border-orange-800">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="p-3 bg-orange-500 rounded-full">
              <AiOutlineSearch className="w-6 h-6 text-white" />
            </div>
            <div>
              <CardTitle className="text-[#494949] mb-1">
                Internal Audit Report
              </CardTitle>
              <CardDescription className="text-[#494949] dark:text-gray-300">
                Per engagement (IIA/IPPF aligned)
              </CardDescription>
            </div>
          </div>
          <span className="text-xs px-4 py-1 bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300 rounded-full">
            Engagement-Based
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className='border-2 border-[#E8E7EA] p-4 rounded-lg bg-[#ffffff]'>
          <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-3">
            Recent Audit Engagements:
          </p>
          <div className="space-y-2">
            {audits.map((audit, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-2 bg-white/60 rounded-lg border border-orange-200/50 dark:border-orange-800/50"
              >
                <div className="text-sm flex items-center text-gray-700 dark:text-gray-300">
                  <BiFile className="text-lg" />
                  <div className="ml-2 flex flex-col">
                    <span className='text-[#000000] font-bold'>{audit.name}</span>
                    <span className="text-[#525252] dark:text-gray-400">
                      {audit.date}
                    </span>
                  </div>
                </div>
                <Badge className={audit.statusColor} variant="secondary">
                  {audit.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button
            className="flex-1 bg-[#E69F00] hover:bg-orange-600 text-white"
            size="lg"
            onClick={handleNavigateToConfig}
          >
            <BiFile className="w-4 h-4 mr-2" />
            Select Engagement
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-[#E69F00] dark:border-orange-700 text-orange-700 dark:text-orange-300 hover:bg-orange-50 dark:hover:bg-orange-950/30"
            onClick={handleNavigateToConfig}
          >
            <AiOutlineSearch className="w-4 h-4 mr-1" />
            Browse All
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}