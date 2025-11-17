// import { Button } from '@/components/common';

import { Button } from '@/components/ui/button';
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
        <div className="flex flex-col md:flex-row gap-3 mb-8 pl-1 pr-1 md:pr-4 lg:pr-7">
          <Button
            variant="outline"
            className="w-full md:w-1/2 px-2 hover:text-primary dark:hover:text-primary text-[13px] font-medium text-primary border-primary"
            onClick={() => setIsDialogOpen(true)}
          >
            Previous Assessments
          </Button>
          <Button
            className="w-full md:w-1/2 px-2 dark:text-white text-[13px] font-medium"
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
