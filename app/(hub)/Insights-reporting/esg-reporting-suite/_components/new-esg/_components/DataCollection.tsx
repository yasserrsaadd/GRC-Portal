'use client';

import { Spinner } from "@/components/ui/spinner";
import Requests from "@/lib/api";
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { SmartFramework, type FrameworkCard } from './SmartFramework';
import TabsView from "./TabsView";

export default function DataCollection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);

  const [frameworksData, setFrameworksData] = useState<FrameworkCard[]>([
    {
      id: 'GCC',
      framework: 'GCC',
      description: 'European Standards',
      coverage: 0,
      requirements: '0/0 requirements',
    },
    {
      id: 'ISSB',
      framework: 'ISSB',
      description: 'General Requirements',
      coverage: 0,
      requirements: '0/0 requirements',
    },
    {
      id: 'GRI',
      framework: 'GRI',
      description: 'Universal Standards 2021',
      coverage: 0,
      requirements: '0/0 requirements',
    },
    {
      id: 'TNFD',
      framework: 'TNFD',
      description: 'Climate (incl. TCFD)',
      coverage: 0,
      requirements: '0/0 requirements',
    },
    {
      id: 'CSRD',
      framework: 'CSRD',
      description: 'European Standards',
      coverage: 0,
      requirements: '0/0 requirements',
    },
  ]);

  const fetchFrameworkReports = useCallback(async () => {
    setIsLoading(true);
    try {
      const fetchPromises = frameworksData.map(async (framework) => {
        try {
          const reports = await Requests.ISSB.getReports({
            limit: 1,
            framework: framework.id
          });

          if (reports && reports.length > 0) {
            const lastReport = reports[0];
            return {
              ...framework,
              reportId: lastReport.id,
              frameworkName: framework.id,
              coverage: lastReport.coverage || 0,
              requirements: lastReport.requirements || '0/0 requirements',
            };
          }
        } catch (error) {
          console.error(`Error fetching ${framework.id} reports:`, error);
        }
        return framework;
      });

      const updatedFrameworks = await Promise.all(fetchPromises);
      setFrameworksData(updatedFrameworks);

      // Set default ISSB report ID in URL if no previous-report exists
      const currentPreviousReport = searchParams.get('previous-report');
      const currentReport = searchParams.get('report');

      if (!currentPreviousReport && !currentReport) {
        const issbFramework = updatedFrameworks.find(fw => fw.frameworkName === 'ISSB');
        if (issbFramework?.reportId) {
          const params = new URLSearchParams(searchParams.toString());
          params.set('previous-report', issbFramework.reportId);
          router.replace(`?${params.toString()}`, { scroll: false });
        }
      }
    } catch (error) {
      console.error('Error fetching framework reports:', error);
    } finally {
      setIsLoading(false);
    }
  }, [frameworksData, searchParams, router]);

  useEffect(() => {
    fetchFrameworkReports();
  }, []);

  // Get the report ID from URL
  const previousReportId = searchParams.get('previous-report');
  const newReportFramework = searchParams.get('report');

  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Spinner className="size-8" />
          <p className="text-sm text-muted-foreground">Loading frameworks data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <SmartFramework frameworks={frameworksData} />
      {(previousReportId || newReportFramework) && (
        <TabsView
          reportId={previousReportId || undefined}
          newReportFramework={newReportFramework || undefined}
          key={`${previousReportId}-${newReportFramework}`}
        />
      )}
    </div>
  )
}