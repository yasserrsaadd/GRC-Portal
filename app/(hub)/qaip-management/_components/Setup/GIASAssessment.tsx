import { Button } from '@/components/common';
import { GIASAssessments, GIASData } from '@/data/QAIP';
import { useState } from 'react';
import InfoCard from './InfoCard';
import PreviousAssessmentsDialog from './PreviousAssessmentsDialog';

interface GIASAssessmentProps {
  onNewAssessment?: (assessmentType: 'gias') => void;
}

function GIASAssessment({ onNewAssessment }: GIASAssessmentProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleNewAssessment = () => {
    // Call the parent callback to switch to standards tab with GIAS
    onNewAssessment?.('gias');
  };

  return (
    <>
      <div className="lg:w-1/3">
        <div className="flex flex-col md:flex-row gap-5 mb-8 lg:pr-5">
          <Button
            variant="OUTLINED"
            className="w-full md:w-1/2 px-2 text-[13px] font-medium"
            onClick={() => setIsDialogOpen(true)}
          >
            Previous Assessments
          </Button>
          <Button
            variant="PRIMARY"
            className="w-full md:w-1/2 px-2 text-[13px] font-medium"
            onClick={handleNewAssessment}
          >
            New Assessment
          </Button>
        </div>
      </div>
      <InfoCard data={GIASData} />

      <PreviousAssessmentsDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        assessments={GIASAssessments}
      />
    </>
  );
}

export default GIASAssessment;
