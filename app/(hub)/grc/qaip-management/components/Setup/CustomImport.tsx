import { Button } from '@/components/common';
import InfoCard from './InfoCard';

const data = [
  'Upload any standards framework (Excel, CSV, PDF)',
  'AI extraction and parsing of your documents',
  'Custom evidence mapping based on your content',
  'Organizational-specific templates',
  'Regulatory compliance support',
  'Industry-specific standard adaptation',
];

function CustomImport() {
  return (
    <>
      <div className="mt-2 mb-8 flex justify-center items-center gap-4">
        <Button variant="OUTLINED" className="min-w-[230px] py-3 min-h-[52px] px-15 font-medium">
          Import Selected Framework
        </Button>
        <Button variant="PRIMARY" className="min-w-[230px] py-3 min-h-[52px] px-15 font-medium">
          Upload Custom File
        </Button>
      </div>
      <InfoCard data={data} />
    </>
  );
}

export default CustomImport;
