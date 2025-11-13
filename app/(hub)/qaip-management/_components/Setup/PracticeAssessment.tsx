import { Button } from '@/components/ui/button';
import { practiceData, UKCodeAssessments } from '@/data/QAIP';
import { useState } from 'react';
import InfoCard from './InfoCard';
import UKPreviousAssessmentsDialog from './UKPreviousAssessmentsDialog';

interface PracticeAssessmentProps {
  onNewAssessment?: (assessmentType: 'uk-code') => void;
}

function PracticeAssessment({ onNewAssessment }: PracticeAssessmentProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleNewAssessment = () => {
    // Call the parent callback to switch to standards tab with UK Code
    onNewAssessment?.('uk-code');
  };

  return (
    <>
      <div className="lg:w-1/2 ml-auto">
        <div className="flex flex-col md:flex-row gap-3 mb-8 pl-1 pr-1 md:pr-4 lg:pl-3 lg:pr-4">
          <Button
            variant="outline"
            className="w-full md:w-1/2 px-2 hover:text-primary dark:hover:text-primary text-[13px] font-medium text-primary border-primary"
            onClick={() => setIsDialogOpen(true)}
          >
            Previous Assessments
          </Button>
          <Button
            className="w-full md:w-1/2 px-2 text-[13px] font-medium dark:text-white"
            onClick={handleNewAssessment}
          >
            New Assessment
          </Button>
        </div>
      </div>
      <InfoCard data={practiceData} />

      <UKPreviousAssessmentsDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        assessments={UKCodeAssessments}
      />
    </>
  );
}

export default PracticeAssessment;
