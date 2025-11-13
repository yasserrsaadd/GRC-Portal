import { Button } from '@/components/ui/button';
import { useAlert } from '@/context/alert-context';
import { GIASData } from '@/data/QAIP';
import { useState } from 'react';

import { useGIASAssessmentStore } from '@/store/qaip/GIASAssessmentStore';
import GIASPreviousAssessmentsDialog from './GIASPreviousAssessmentsDialog';
import InfoCard from './InfoCard';

interface GIASAssessmentProps {
  onNewAssessment?: (assessmentType: 'gias') => void;
}

function GIASAssessment({ onNewAssessment }: GIASAssessmentProps) {
  const { addAlert } = useAlert();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { startNewAssessment } = useGIASAssessmentStore();

  const handleNewAssessment = async () => {
    try {
      // Load the new assessment
      await startNewAssessment();

      //  switch to standards tab with GIAS
      onNewAssessment?.('gias');
    } catch (error) {
      addAlert({
        type: 'error',
        title: 'Error loading assessment template',
        duration: 5000,
      });
    }
  };

  return (
    <>
      <div className="lg:w-1/2">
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

      <GIASPreviousAssessmentsDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onEditAssessment={onNewAssessment}
      />
    </>
  );
}

export default GIASAssessment;
