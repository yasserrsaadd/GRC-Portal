import { Button } from '@/components/common';
import InfoCard from './InfoCard';

const data = [
  'Complete IIA Global Internal Audit Standards 2025',
  'Complete UK Code of Practice Assessment',
  'Pre-mapped evidence requirements for each standard',
  'AI-powered compliance gap analysis',
  'Risk-based prioritization of implementation',
  'Quarterly compliance monitoring dashboard',
];

function GIASAssessment() {
  return (
    <>
      <div className="lg:w-1/3">
        <div className="flex flex-col md:flex-row gap-5 mb-8 lg:pr-5">
          <Button variant="OUTLINED" className="w-full md:w-1/2 px-2 text-[13px] font-medium">
            Previous Assessments
          </Button>
          <Button variant="PRIMARY" className="w-full md:w-1/2 px-2 text-[13px] font-medium">
            New Assessment
          </Button>
        </div>
      </div>
      <InfoCard data={data} />
    </>
  );
}

export default GIASAssessment;
