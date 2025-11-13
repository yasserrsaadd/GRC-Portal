import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import { useAlert } from '@/context/alert-context';
import { Download, Eye } from 'lucide-react';
import { useState } from 'react';

interface Assessment {
  id: string;
  date: string;
  name: string;
}

interface UKPreviousAssessmentsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  assessments: Assessment[];
}

function UKPreviousAssessmentsDialog({
  open,
  onOpenChange,
  assessments,
}: UKPreviousAssessmentsDialogProps) {
  const { addAlert } = useAlert();
  const [isLoading, setIsloading] = useState(false);
  const handleViewReport = (assessmentId: string) => {
    console.log('View report:', assessmentId);
  };

  const handleDownloadReport = (assessmentId: string) => {
    console.log('Download report:', assessmentId);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[90%] lg:max-w-4xl max-h-[80vh] overflow-auto bg-bg-light border-border-muted ">
        <DialogHeader>
          <DialogTitle className="text-2xl text-start font-semibold">
            Previous Assessments
          </DialogTitle>
        </DialogHeader>
        {isLoading ? (
          <Spinner />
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
                  </tr>
                </thead>
                <tbody>
                  {assessments.length > 0 ? (
                    assessments.map((assessment) => (
                      <tr
                        key={assessment.id}
                        className="border-b border-border-subtle transition-colors"
                      >
                        <td className="py-3 px-4 text-secondery">{assessment.date}</td>
                        <td className="py-3 px-4 text-secondery">{assessment.name}</td>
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
                      <td colSpan={4} className="py-8 text-center text-gray-500">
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
