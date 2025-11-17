import { Button } from '@/components/ui/button';
import { practiceData } from '@/data/QAIP';
import useUKCodeStore from '@/store/qaip/uk-code-store';
import { useEffect, useState } from 'react';
import InfoCard from './InfoCard';
import UKPreviousAssessmentsDialog from './UKPreviousAssessmentsDialog';

interface PracticeAssessmentProps {
  onNewAssessment?: (assessmentType: 'uk-code') => void;
}

function PracticeAssessment({ onNewAssessment }: PracticeAssessmentProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { fetchFramework, createNewAssessment, framework } = useUKCodeStore();

  useEffect(() => {
    // Fetch framework
    if (!framework) {
      fetchFramework();
    }
  }, [framework, fetchFramework]);

  const handleNewAssessment = async () => {
    try {
      if (!framework) {
        await fetchFramework();
      }

      // Create new assessment
      createNewAssessment();

      // Switch to UK Code tab
      onNewAssessment?.('uk-code');
    } catch (error) {
      console.error('Error creating new assessment:', error);
    }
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
        onEditAssessment={onNewAssessment}
      />
    </>
  );
}

export default PracticeAssessment;
