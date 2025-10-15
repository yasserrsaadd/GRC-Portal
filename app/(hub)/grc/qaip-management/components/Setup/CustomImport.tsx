"use client"
import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/common';
import {
  Dialog,
  DialogTrigger,
} from '@/components/ui/dialog';
import InfoCard from './InfoCard';
import { UploadDialog } from './UploadDialog';
import { ImportDialog } from './ImportDialog';

const data = [
  'Upload any standards framework (Excel, CSV, PDF)',
  'AI extraction and parsing of your documents',
  'Custom evidence mapping based on your content',
  'Organizational-specific templates',
  'Regulatory compliance support',
  'Industry-specific standard adaptation',
];

function CustomImport() {
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [hasUploadedFile, setHasUploadedFile] = useState(false);

  const handleUploadComplete = () => {
    setHasUploadedFile(true);
    setIsUploadOpen(false);
  };

  const handleImportComplete = () => {
    setIsImportOpen(false);
    // Add any additional logic needed after import completes
  };

  return (
    <>
      <div className="mt-2 mb-8 flex flex-col lg:flex-row justify-center items-center gap-4">
        {/* Import Dialog */}
        <Dialog open={isImportOpen} onOpenChange={setIsImportOpen}>
          <DialogTrigger asChild>
            <Button
              variant="OUTLINED"
              className="min-w-[326px] py-3 min-h-[52px] px-10 font-medium"
              disabled={!hasUploadedFile}
            >
              Import Selected Framework
            </Button>
          </DialogTrigger>
          <ImportDialog onImportComplete={handleImportComplete} />
        </Dialog>

        {/* Upload Dialog */}
        <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
          <DialogTrigger asChild>
            <Button 
              variant="PRIMARY" 
              className="min-w-[326px] py-3 min-h-[52px] px-10 font-medium relative"
            >
              <span className="flex items-center gap-2">
                Upload Custom File
                {hasUploadedFile && (
                  <CheckCircle2 className="w-5 h-5 text-green-400 animate-in zoom-in duration-300" />
                )}
              </span>
            </Button>
          </DialogTrigger>
          <UploadDialog onUploadComplete={handleUploadComplete} />
        </Dialog>
      </div>
      <InfoCard data={data} />
    </>
  );
}

export default CustomImport;