import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';

import useUKCodeStore from '@/store/qaip/uk-code-store';
import { Download, Edit, Eye } from 'lucide-react';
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
      });
    } catch (error) {
      console.error('Error loading assessment:', error);
      addAlert({
        title: 'Error',
        description: 'Failed to load assessment. Please try again.',
        type: 'error',
      });
    }
  };

  const handleViewReport = (assessmentId: number) => {
    console.log('View report:', assessmentId);
    addAlert({
      title: 'Coming Soon',
      description: 'View report feature will be available soon.',
      type: 'info',
    });
  };

  const handleDownloadReport = (assessmentId: number) => {
    console.log('Download report:', assessmentId);
    addAlert({
      title: 'Coming Soon',
      description: 'Download report feature will be available soon.',
      type: 'info',
    });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[90%] lg:max-w-5xl max-h-[80vh] overflow-auto bg-bg-light border-border-muted">
        <DialogHeader>
          <DialogTitle className="text-2xl text-start font-semibold">
            Previous Assessments
          </DialogTitle>
        </DialogHeader>
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Spinner />
          </div>
        ) : (
          <div className="mt-4">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead className="text-text-muted">
                  <tr className="border-b border-border-muted">
                    <th className="text-center py-3 px-4 font-semibold text-secondery">Date</th>
                    <th className="text-center py-3 px-4 font-semibold text-secondery">Name</th>
                    <th className="text-center py-3 px-4 font-semibold text-secondery">Edit</th>
                    <th className="text-center py-3 px-4 font-semibold text-secondery">
                      View Report
                    </th>
                    <th className="text-center py-3 px-4 font-semibold text-secondery">
                      Download Report
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {assessments.length > 0 ? (
                    assessments.map((assessment) => (
                      <tr
                        key={assessment.id}
                        className="border-b border-border-subtle transition-colors hover:bg-bg-3"
                      >
                        <td className="py-3 px-4 text-secondery text-center">
                          {formatDate(assessment.created_at)}
                        </td>
                        <td className="py-3 px-4 text-secondery text-center">
                          {assessment.name || `Assessment #${assessment.id}`}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <Button
                            variant="outline"
                            onClick={() => handleEditAssessment(assessment.id)}
                            className="inline-flex items-center gap-2 px-4 py-2 border-primary text-primary hover:text-primary"
                          >
                            <Edit size={16} />
                            Edit
                          </Button>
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
                            Download report
                          </Button>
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
