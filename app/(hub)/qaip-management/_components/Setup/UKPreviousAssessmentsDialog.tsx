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

import useUKCodeStore from '@/store/qaip/uk-code-store';
import { Download, Edit, Eye, MoreVertical } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Assessment {
  id: number;
  created_at: string;
  name: string;
}

interface UKPreviousAssessmentsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEditAssessment?: (assessmentType: 'uk-code') => void;
}

function UKPreviousAssessmentsDialog({
  open,
  onOpenChange,
  onEditAssessment,
}: UKPreviousAssessmentsDialogProps) {
  const { addAlert } = useAlert();
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { loadAssessmentForEdit } = useUKCodeStore();

  useEffect(() => {
    if (open) {
      fetchAssessments();
    }
  }, [open]);

  const fetchAssessments = async () => {
    setIsLoading(true);
    try {
      const response = await Requests.QaManagement.getCPAAssessments();
      setAssessments(response || []);
    } catch (error) {
      console.error('Error fetching assessments:', error);
      addAlert({
        title: 'Error',
        description: 'Failed to load assessments. Please try again.',
        type: 'error',
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditAssessment = async (assessmentId: number) => {
    try {
      await loadAssessmentForEdit(assessmentId);
      onOpenChange(false);
      onEditAssessment?.('uk-code');
      addAlert({
        title: 'Assessment Loaded',
        description: 'Assessment loaded successfully. You can now edit it.',
        type: 'success',
        duration: 3000,
      });
    } catch (error) {
      console.error('Error loading assessment:', error);
      addAlert({
        title: 'Error',
        description: 'Failed to load assessment. Please try again.',
        type: 'error',
        duration: 3000,
      });
    }
  };

  const handleViewReport = (assessmentId: number) => {
    console.log('View report:', assessmentId);
    addAlert({
      title: 'Coming Soon',
      description: 'View report feature will be available soon.',
      type: 'info',
      duration: 3000,
    });
  };

  const handleDownloadReport = (assessmentId: number) => {
    console.log('Download report:', assessmentId);
    addAlert({
      title: 'Coming Soon',
      description: 'Download report feature will be available soon.',
      type: 'info',
      duration: 3000,
    });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getQuarter = (dateString: string) => {
    const date = new Date(dateString);
    const month = date.getMonth() + 1;
    const quarter = Math.ceil(month / 3);
    return quarter;
  };

  const formatAssessmentName = (dateString: string) => {
    const date = new Date(dateString);
    const quarter = getQuarter(dateString);
    const year = date.getFullYear();
    return `Q${quarter} ${year} UK Code of Practice Assessment`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[90%] lg:max-w-5xl max-h-[80vh] overflow-auto bg-bg-light border-border-muted">
        <DialogHeader>
          <DialogTitle className="text-2xl text-start font-semibold text-text-muted border-b pb-4 border-border">
            Previous Assessments
          </DialogTitle>
        </DialogHeader>
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Spinner className="size-8 text-primary" />
          </div>
        ) : (
          <div className="mt-4">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead className="text-text-muted">
                  <tr className="border-b border-border-muted">
                    <th className="text-center py-3 px-4 font-semibold text-secondery">Date</th>
                    <th className="text-center py-3 px-4 font-semibold text-secondery">Name</th>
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
                  {assessments.length > 0 ? (
                    assessments.map((assessment) => (
                      <tr
                        key={assessment.id}
                        className="border-b border-border-subtle transition-colors hover:bg-bg-3 text-text-muted"
                      >
                        <td className="py-3 px-4 text-secondery text-center">
                          {formatDate(assessment.created_at)}
                        </td>
                        <td className="py-3 px-4 text-secondery text-center">
                          {assessment.name || formatAssessmentName(assessment.created_at)}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <Button
                            variant="outline"
                            onClick={() => handleViewReport(assessment.id)}
                            className="inline-flex items-center gap-2 px-4 py-2 border-primary text-primary hover:text-primary"
                          >
                            <Eye size={16} />
                            View report
                          </Button>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <Button
                            onClick={() => handleDownloadReport(assessment.id)}
                            className="inline-flex items-center gap-2 px-4 py-2 dark:text-white"
                          >
                            <Download size={16} />
                            Download
                          </Button>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-background">
                              <DropdownMenuItem
                                onClick={() => handleEditAssessment(assessment.id)}
                                className="cursor-pointer text-text-muted"
                              >
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-500">
                        No previous assessments found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default UKPreviousAssessmentsDialog;
