import { Button } from '@/components/common';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Download, Eye } from 'lucide-react';

interface Assessment {
  id: string;
  date: string;
  name: string;
}

interface PreviousAssessmentsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  assessments: Assessment[];
}

function PreviousAssessmentsDialog({
  open,
  onOpenChange,
  assessments,
}: PreviousAssessmentsDialogProps) {
  const handleViewReport = (assessmentId: string) => {
    console.log('View report:', assessmentId);
  };

  const handleDownloadReport = (assessmentId: string) => {
    console.log('Download report:', assessmentId);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[90%] lg:max-w-4xl max-h-[80vh] overflow-auto bg-white dark:bg-[#161616] border-subtle ">
        <DialogHeader>
          <DialogTitle className="text-2xl text-start font-semibold">
            Previous Assessments
          </DialogTitle>
        </DialogHeader>
        <div className="mt-4">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">View Report</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">
                    Download Report
                  </th>
                </tr>
              </thead>
              <tbody>
                {assessments.length > 0 ? (
                  assessments.map((assessment) => (
                    <tr key={assessment.id} className="border-b hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4 text-gray-600">{assessment.date}</td>
                      <td className="py-3 px-4 text-gray-800">{assessment.name}</td>
                      <td className="py-3 px-4 text-center">
                        <Button
                          variant="OUTLINED"
                          onClick={() => handleViewReport(assessment.id)}
                          className="inline-flex items-center gap-2 px-4 py-2"
                        >
                          <Eye size={16} />
                          View
                        </Button>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <Button
                          variant="PRIMARY"
                          onClick={() => handleDownloadReport(assessment.id)}
                          className="inline-flex items-center gap-2 px-4 py-2"
                        >
                          <Download size={16} />
                          Download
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
      </DialogContent>
    </Dialog>
  );
}

export default PreviousAssessmentsDialog;
