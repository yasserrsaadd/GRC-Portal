import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { practiceData, UKCodeAssessments } from '@/data/QAIP';
import InfoCard from './InfoCard';
import PreviousAssessmentsDialog from './PreviousAssessmentsDialog';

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
      <div className="lg:w-1/3 mx-auto">
        <div className="flex flex-col md:flex-row gap-5 mb-8 px-3 pr-8">
          <Button
            variant="outline"
            className="w-full md:w-1/2 px-2 text-[13px] font-medium text-primary border-primary"
            onClick={() => setIsDialogOpen(true)}
          >
            Previous Assessments
          </Button>
          <Button
            className="w-full md:w-1/2 px-2 text-[13px] font-medium"
            onClick={handleNewAssessment}
          >
            New Assessment
          </Button>
        </div>
      </div>
      <InfoCard data={practiceData} />

      <PreviousAssessmentsDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        assessments={UKCodeAssessments}
      />
    </>
  );
}

export default PracticeAssessment;
