import { Button } from '@/components/common';
import InfoCard from './InfoCard';

const data = [
  'Essential IIA Global Internal Audit Standards 2025',
  'Pre-mapped evidence requirements for each standard',
  'AI-powered compliance gap analysis',
  '75+ evidence templates (charters, policies, procedures)',
  'Risk-based prioritization of implementation',
  'Quarterly compliance monitoring dashboard',
];

function PracticeAssessment() {
  return (
    <>
      <div className="lg:w-1/3 mx-auto">
        <div className="flex flex-col md:flex-row gap-5 mb-8 lg:px-3">
          <Button variant="OUTLINED" className="w-full md:w-1/2 px-2 text-[13px] font-medium">
            Previous Assessments
          </Button>
          <Button variant="PRIMARY" className="w-full md:w-1/2 px-2 text-[13px] font-medium">
            New Assessment
          </Button>
        </div>
      </div>
      <InfoCard data={data} />;
    </>
  );
}

export default PracticeAssessment;
