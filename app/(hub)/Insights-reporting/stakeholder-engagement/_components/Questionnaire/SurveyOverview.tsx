import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { SurveyOverviewProps } from '@/lib/types/questionnaire.types';
import { FileText, Target } from 'lucide-react';

function SurveyOverview({ analytics, surveyInfo }: SurveyOverviewProps) {
  if (!surveyInfo) {
    return (
      <div className="space-y-6">
        <div className="border border-border rounded-lg p-6 shadow-sm text-center">
          <p className="text-lg text-muted-foreground">
            No survey data available. Please check back later.
          </p>
        </div>
      </div>
    );
  }

  const { title, target, totalResponses: totalRes } = surveyInfo;
  const { questionWiseAnalysis, completionStats } = analytics || {};
  const averageCompletion = completionStats?.averageCompletion || 0;

  return (
    <div className="space-y-6 bg-white dark:bg-bg-2 border border-subtle rounded-md shadow-sm">
      <div className="p-6">
        <div className="flex justify-between items-start pb-4">
          <div>
            <h3 className="text-2xl font-semibold">Survey Overview</h3>
            <p className="text-sm text-muted-foreground text-secondery">Key metrics for {title}</p>
          </div>
          <Badge variant="default" className="text-sm px-3 py-1 bg-info text-bg-1">
            {totalRes} Response(s)
          </Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Completion Rate */}
          <div className="border border-subtle rounded-md p-4">
            <div className="flex justify-between items-center pb-2">
              <span className="text-xs font-medium uppercase text-muted">Completion Rate</span>
              <Badge
                variant={averageCompletion >= 80 ? 'default' : 'secondary'}
                className={`text-xs text-bg-1 ${averageCompletion >= 80 ? 'bg-success' : 'bg-info'}`}
              >
                {averageCompletion}%
              </Badge>
            </div>
            <Progress
              value={averageCompletion}
              className="w-full h-2 bg-bg-4 [&_[data-slot=progress-indicator]]:bg-success"
            />
          </div>

          {/* Target Audience */}
          <div className="border border-subtle rounded-md p-4">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-medium uppercase text-muted block">
                  Target Audience
                </span>
                <h4 className="text-lg font-medium mt-1 capitalize">{target}</h4>
              </div>
              <Target className="h-6 w-6 text-secondary" />
            </div>
          </div>

          {/* Questions Analyzed */}
          <div className="border border-subtle rounded-md p-4">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-medium uppercase text-muted block">
                  Questions Analyzed
                </span>
                <h4 className="text-lg font-medium mt-1">{questionWiseAnalysis?.length || 0}</h4>
              </div>
              <FileText className="h-6 w-6 text-warning" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SurveyOverview;
