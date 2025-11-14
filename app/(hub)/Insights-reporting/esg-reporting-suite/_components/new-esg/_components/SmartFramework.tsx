'use client';

import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Stars } from "@/public/assets/icons";
import { useRouter, useSearchParams } from 'next/navigation';

export interface FrameworkCard {
  id: string;
  framework: string;
  description: string;
  coverage: number;
  requirements: string;
  color?: string;
  reportId?: string;
  frameworkName?: string;
}

export interface SmartFrameworkProps {
  frameworks: FrameworkCard[];
}

export const SmartFramework: React.FC<SmartFrameworkProps> = ({
  frameworks,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentPreviousReport = searchParams.get('previous-report');

  const isCurrentFramework = (framework: FrameworkCard) => {
    if (!currentPreviousReport) return false;
    const reportId = framework.reportId || framework.id;
    return currentPreviousReport.includes(reportId.toLowerCase()) ||
      currentPreviousReport.toLowerCase().includes(framework.framework.toLowerCase());
  };

  const handleContinueReport = (framework: FrameworkCard) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('report');
    const reportId = framework.reportId || framework.id;
    params.set('previous-report', reportId);
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const handleStartNewReport = (framework: FrameworkCard) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('previous-report');
    const frameworkName = framework.frameworkName || framework.id;
    params.set('report', frameworkName);
    router.push(`?${params.toString()}`, { scroll: false });
  };

  return (
    <div
      className='rounded-3xl bg-primary-light border border-primary p-4 shadow-sm'
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Stars />
        <h2 className="text-2xl font-bold text-text">Choose your Framework</h2>
      </div>

      {/* Framework Cards Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {frameworks.map((framework) => (
          <div
            key={framework.id}
            className={`group relative overflow-hidden rounded-2xl border border-primary ${isCurrentFramework(framework) ? 'bg-primary/10' : 'bg-background'} p-6 shadow-sm transition-all duration-300 hover:shadow-md`}
          >
            {/* Card Content */}
            <div className="relative z-10">
              {/* Header with abbreviation and percentage */}
              <div className="mb-4 flex items-start justify-between">
                <h3 className="text-xl font-bold text-text">
                  {framework.framework}
                </h3>
                <span
                  className='text-2xl text-primary font-bold'
                >
                  {framework.coverage}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <Progress
                  value={framework.coverage}
                  className="h-2 bg-bg-gray [&>[data-slot=progress-indicator]]:transition-all [&>[data-slot=progress-indicator]]:duration-500"
                />
              </div>

              {/* Description and Requirements */}
              <div className="space-y-1">
                <p className="text-sm font-medium text-text">
                  {framework.description}
                </p>
                <p className="text-xs text-muted-foreground">{framework.requirements}</p>
              </div>
              <div className='flex justify-between max-w-full mt-4 gap-2'>
                {isCurrentFramework(framework) ? (
                  <>
                    <Button
                      variant="outline"
                      onClick={() => handleStartNewReport(framework)}
                      className="flex-1 bg-primary hover:bg-primary-hover text-white"
                    >
                      + Start New Report
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      onClick={() => handleContinueReport(framework)}
                      className="flex-1 bg-primary/80 text-white hover:bg-primary-hover"
                    >
                      ▶ Continue Report
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SmartFramework;
