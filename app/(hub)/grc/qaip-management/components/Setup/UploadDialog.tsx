import { Button } from '@/components/common';
import { DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { CheckCircle2, FileUp, Upload } from 'lucide-react';
import { useState } from 'react';
import FileRequirements from './FileRequirements';

interface UploadDialogProps {
  onUploadComplete: () => void;
}

export function UploadDialog({ onUploadComplete }: UploadDialogProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && isValidFileType(droppedFile)) {
      handleFileUpload(droppedFile);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && isValidFileType(selectedFile)) {
      handleFileUpload(selectedFile);
    }
  };

  const isValidFileType = (file: File) => {
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'text/csv',
    ];
    return (
      validTypes.includes(file.type) ||
      file.name.endsWith('.xlsx') ||
      file.name.endsWith('.xls') ||
      file.name.endsWith('.csv')
    );
  };

  const handleFileUpload = (uploadedFile: File) => {
    setFile(uploadedFile);
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setIsComplete(true);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleDone = () => {
    onUploadComplete();
  };

  return (
    <DialogContent className="bg-white dark:bg-[#161616] border-subtle sm:max-w-lg md:max-w-3xl max-h-[95vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Upload Custom Framework</DialogTitle>
      </DialogHeader>

      <div>
        <div className="space-y-6">
          {!file && (
            <>
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`
              relative border-2 border-dashed rounded-lg p-10 text-center transition-all duration-200
              ${
                isDragging
                  ? 'border-[#359A9B] bg-[#359A9B]/5'
                  : 'border-gray-300 dark:border-gray-700 hover:border-[#359A9B] hover:bg-gray-50 dark:hover:bg-gray-900'
              }
            `}
              >
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleFileSelect}
                />

                <label htmlFor="file-upload" className="cursor-pointer">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                      <Upload className="w-8 h-8 text-gray-600 dark:text-gray-400" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        Upload Your Custom Framework
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Drag & drop your file here or click to browse
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        Supported formats: .xlsx, .xls, .csv
                      </p>
                    </div>
                  </div>
                </label>
              </div>

              <FileRequirements />
            </>
          )}

          {file && !isComplete && (
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <FileUp className="w-5 h-5 text-[#359A9B]" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>

              {isUploading && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Uploading...</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {uploadProgress}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#359A9B] transition-all duration-300 ease-out relative overflow-hidden"
                      style={{ width: `${uploadProgress}%` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {isComplete && (
            <div className="space-y-6">
              <div className="flex flex-col items-center justify-center py-8 space-y-4 animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
                </div>
                <div className="text-center space-y-1">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                    Upload Complete!
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{file?.name}</p>
                </div>
              </div>

              <div className="flex justify-center">
                <Button variant="PRIMARY" className="py-3 font-medium px-15" onClick={handleDone}>
                  Done
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
      `}</style>
    </DialogContent>
  );
}
