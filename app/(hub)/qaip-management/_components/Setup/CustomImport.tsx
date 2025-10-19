'use client';
import { Button } from '@/components/common';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { importData } from '@/data/QAIP';
import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { ImportDialog } from './ImportDialog';
import InfoCard from './InfoCard';
import { UploadDialog } from './UploadDialog';

interface CustomImportProps {
  onImportComplete?: () => void;
}

function CustomImport({ onImportComplete }: CustomImportProps) {
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [hasUploadedFile, setHasUploadedFile] = useState(false);

  const handleUploadComplete = () => {
    setHasUploadedFile(true);
    setIsUploadOpen(false);
  };

  const handleImportComplete = () => {
    setIsImportOpen(false);
    // Call the parent callback to switch to standards tab
    onImportComplete?.();
  };

  return (
    <>
      <div className="lg:w-1/3 lg:ml-auto  mb-8 flex flex-col md:flex-row justify-end items-center gap-5 lg:pl-5">
        {/* Import Dialog */}
        <Dialog open={isImportOpen} onOpenChange={setIsImportOpen}>
          <DialogTrigger asChild>
            <Button
              variant="OUTLINED"
              className="w-full md:w-1/2 font-medium text-[13px]"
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
              className="w-full md:w-1/2 font-medium relative flex justify-center items-center text-[13px] py-2.5"
            >
              <span className="flex items-center gap-2">
                Upload Custom File
                {hasUploadedFile && (
                  <CheckCircle2 className="w-5 h-5 animate-in zoom-in duration-300" />
                )}
              </span>
            </Button>
          </DialogTrigger>
          <UploadDialog onUploadComplete={handleUploadComplete} />
        </Dialog>
      </div>
      <InfoCard data={importData} />
    </>
  );
}

export default CustomImport;
