import { Button } from '@/components/common';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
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
      <div className="mt-2 mb-8 flex flex-col lg:flex-row justify-center items-center gap-4">
        <Dialog>
          <DialogTrigger>
            <Button
              variant="OUTLINED"
              className="min-w-[326px] py-3 min-h-[52px] px-10 font-medium"
            >
              Import Selected Framework
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-white dark:bg-[#161616] border-subtle">
            <DialogHeader>
              <DialogTitle>Importing Custom Import</DialogTitle>
            </DialogHeader>
            content
          </DialogContent>
        </Dialog>

        {/* dialog 2 */}

        <Dialog>
          <DialogTrigger>
            <Button variant="PRIMARY" className="min-w-[326px] py-3 min-h-[52px] px-10 font-medium">
              Upload Custom File
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-white dark:bg-[#161616] border-subtle">
            <DialogHeader>
              <DialogTitle>Upload Custom Framework</DialogTitle>
            </DialogHeader>
            content
          </DialogContent>
        </Dialog>
      </div>
      <InfoCard data={data} />
    </>
  );
}

export default CustomImport;
