import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { FileText, Target } from "lucide-react";

interface SurveyOverviewProps {
  survey: any;
  analytics: any;
  surveyInfo?: {
    title: string;
    target: string;
    createdAt: string;
    totalResponses: number;
  } | null;
}

function SurveyOverview({ analytics, surveyInfo }: SurveyOverviewProps) {
  if (!surveyInfo) {
    return (
      <div className="space-y-6">
        <div className="border border-border rounded-lg p-6 shadow-sm text-center">
          <p className="text-lg text-muted-foreground">No survey data available. Please check back later.</p>
        </div>
      </div>
    );
  }

  const { title, target, totalResponses: totalRes } = surveyInfo;
  const { questionWiseAnalysis, completionStats } = analytics || {};
  const averageCompletion = completionStats?.averageCompletion || 0;

  return (
    <div className="space-y-6 bg-white dark:bg-[#161616] border border-subtle rounded-md shadow-sm">
      <div className="p-6">
        <div className="flex justify-between items-start pb-4">
          <div>
            <h3 className="text-2xl font-semibold">Survey Overview</h3>
            <p className="text-sm text-muted-foreground text-secondery">Key metrics for {title}</p>
          </div>
          <Badge variant="default" className="text-sm px-3 py-1 bg-[#228BE6] text-white">
            {totalRes} Response(s)
          </Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Completion Rate */}
          <div className="border border-subtle rounded-md p-4">
            <div className="flex justify-between items-center pb-2">
              <span className="text-xs font-medium uppercase text-muted">Completion Rate</span>
              <Badge
                variant={averageCompletion >= 80 ? "default" : "secondary"}
                className={`text-xs text-white ${averageCompletion >= 80 ? "bg-[#40C057]" : "bg-[#228BE6]"}`}
              >
                {averageCompletion}%
              </Badge>
            </div>
            <Progress
              value={averageCompletion}
              className="w-full h-2 bg-[#E9ECEF] [&_[data-slot=progress-indicator]]:bg-[#40C057]"
            />
          </div>

          {/* Target Audience */}
          <div className="border border-subtle rounded-md p-4">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-medium uppercase text-muted block">Target Audience</span>
                <h4 className="text-lg font-medium mt-1">{target}</h4>
              </div>
              <Target className="h-6 w-6 text-[#BE4BDB]" />
            </div>
          </div>

          {/* Questions Analyzed */}
          <div className="border border-subtle rounded-md p-4">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-medium uppercase text-muted block">Questions Analyzed</span>
                <h4 className="text-lg font-medium mt-1">{questionWiseAnalysis?.length || 0}</h4>
              </div>
              <FileText className="h-6 w-6 text-[#FD8E31]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SurveyOverview;