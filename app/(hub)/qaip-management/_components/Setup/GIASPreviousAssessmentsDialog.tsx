import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Spinner } from '@/components/ui/spinner';
import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import { useGIASAssessmentStore } from '@/store/qaip/GIASAssessmentStore';

import { format } from 'date-fns';
import { Download, Eye, MoreVertical, SquarePen } from 'lucide-react';
import { useEffect, useState } from 'react';

interface GIASAssessment {
  id: number;
  created_at: string;
  status: string;
}

interface GIASPreviousAssessmentsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEditAssessment?: (assessmentType: 'gias') => void;
}

function GIASPreviousAssessmentsDialog({
  open,
  onOpenChange,
  onEditAssessment,
}: GIASPreviousAssessmentsDialogProps) {
  const { addAlert } = useAlert();
  const [isLoading, setIsLoading] = useState(false);
  const [assessmentsData, setAssessmentsData] = useState<GIASAssessment[]>([]);
  const { startEditAssessment } = useGIASAssessmentStore();

  const handleViewReport = (assessmentId: number) => {
    console.log('View report:', assessmentId);
  };

  const handleDownloadReport = (assessmentId: number) => {
    console.log('Download report:', assessmentId);
  };

  const handleEdit = async (assessmentId: number) => {
    try {
      // Load the assessment
      await startEditAssessment(assessmentId);

      onOpenChange(false);

      // Switch to the standards tab
      onEditAssessment?.('gias');

      addAlert({
        type: 'success',
        title: 'Assessment loaded for editing',
        duration: 3000,
      });
    } catch (error) {
      addAlert({
        type: 'error',
        title: 'Error loading assessment',
        description: `${error}`,
        duration: 5000,
      });
    }
  };

  const fetchGIASAssessments = async () => {
    setIsLoading(true);
    try {
      const res = await Requests.QaManagement.getGIASAssessments();
      setAssessmentsData(res);
    } catch (error) {
      addAlert({
        type: 'error',
        title: 'Error fetching GIAS assessments',
        description: `${error}`,
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      fetchGIASAssessments();
    }
  }, [open]);

  // Format assessment row
  const formatAssessmentRow = (assessment: GIASAssessment) => {
    const date = new Date(assessment.created_at);
    const year = date.getFullYear();
    const month = date.getMonth();
    const quarter = Math.floor(month / 3) + 1;

    const quarterName = `Q${quarter} ${year} GIAS Compliance Assessment`;
    const formattedDate = format(date, 'yyyy-MM-dd');

    return { date: formattedDate, name: quarterName };
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[90%] md:max-w-3xl lg:max-w-5xl max-h-[80vh] overflow-auto bg-bg-light border-border-muted">
        <DialogHeader>
          <DialogTitle className="text-2xl text-start font-semibold border-b pb-4 border-border text-text-muted">
            Previous Assessments
          </DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <div className="flex justify-center text-primary py-12">
            <Spinner className="size-8" />
          </div>
        ) : assessmentsData.length > 0 ? (
          <div className="mt-4">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead className="text-text-muted">
                  <tr className="border-b border-border-muted">
                    <th className="text-left py-3 px-4 font-semibold text-secondery">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-secondery">Name</th>
                    <th className="text-center py-3 px-4 font-semibold text-secondery">
                      View Report
                    </th>
                    <th className="text-center py-3 px-4 font-semibold text-secondery">
                      Download Report
                    </th>
                    <th className="text-center py-3 px-4 font-semibold text-secondery">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {assessmentsData.map((assessment) => {
                    const { date, name } = formatAssessmentRow(assessment);

                    return (
                      <tr
                        key={assessment.id}
                        className="border-b border-border-subtle hover:bg-muted/50 transition-colors"
                      >
                        <td className="py-3 px-4 text-text-muted">{date}</td>
                        <td className="py-3 px-4 text-text-muted font-medium">{name}</td>
                        <td className="py-3 px-4 text-center">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewReport(assessment.id)}
                            className="inline-flex items-center gap-1.5 border-primary text-primary hover:bg-primary hover:text-white"
                          >
                            <Eye size={16} />
                            View Report
                          </Button>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <Button
                            size="sm"
                            onClick={() => handleDownloadReport(assessment.id)}
                            className="inline-flex items-center gap-1.5 dark:text-white"
                          >
                            <Download size={16} />
                            Download
                          </Button>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical size={16} />
                                <span className="sr-only">Actions</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                              align="end"
                              className="bg-background border-border"
                            >
                              <DropdownMenuItem
                                onClick={() => handleEdit(assessment.id)}
                                className="hover:bg-accent text-text-muted cursor-pointer"
                              >
                                <SquarePen className="mr-2 h-4 w-4 text-text-muted" />
                                Edit
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="py-12 text-center text-muted-foreground">
            No previous assessments found
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default GIASPreviousAssessmentsDialog;
