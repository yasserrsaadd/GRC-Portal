'use client';

import { Input } from '@/components/ui/input';
import { Check, Link, Loader2, Upload, X } from 'lucide-react';
import { useState } from 'react';

interface EvidenceUploadProps {
  rowId: string;
  existingEvidence: [{ name: string; url: string }[] | null, string | null] | null;
  onFileChange: (file: File[] | null) => void;
  onUrlChange: (url: string) => void;
  onUpload: () => Promise<void>;
  onDelete: () => void;
}

export function EvidenceUpload({
  rowId,
  existingEvidence,
  onFileChange,
  onUrlChange,
  onUpload,
  onDelete,
}: EvidenceUploadProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[] | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; url: string }[] | null>(
    existingEvidence?.[0] || null,
  );

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const fileArray = Array.from(files);
      setSelectedFiles(fileArray);
      onFileChange(fileArray);
    }
  };

  const handleUpload = async () => {
    setIsUploading(true);
    try {
      await onUpload();
      setUploadedFiles(selectedFiles?.map((f) => ({ name: f.name, url: '' })) || null);
      setSelectedFiles(null);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = () => {
    setSelectedFiles(null);
    setUploadedFiles(null);
    onDelete();
  };

  const hasFiles = selectedFiles || uploadedFiles || existingEvidence?.[0];

  return (
    <div className="space-y-2 w-full min-w-[170px]">
      {!hasFiles ? (
        <label className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-md cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
          <Upload size={16} />
          <span className="text-sm">Upload evidence</span>
          <input type="file" multiple className="hidden" onChange={handleFileSelect} />
        </label>
      ) : (
        <div className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-800 rounded-md">
          <div className="flex-1 min-w-0">
            {(existingEvidence?.[0] || uploadedFiles)?.map((file, idx) => (
              <a
                key={idx}
                href={file.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-blue-600 hover:underline truncate"
              >
                {file.name}
              </a>
            ))}
            {selectedFiles?.map((file, idx) => (
              <p key={idx} className="text-sm truncate">
                {file.name}
              </p>
            ))}
          </div>
          <div className="flex gap-1">
            {isUploading ? (
              <Loader2 size={18} className="animate-spin text-gray-500" />
            ) : (
              <>
                <button
                  onClick={handleDelete}
                  className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                >
                  <X size={18} className="text-red-600" />
                </button>
                {selectedFiles && !uploadedFiles && (
                  <button
                    onClick={handleUpload}
                    className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                  >
                    <Check size={18} className="text-green-600" />
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* <div className="relative">
        <Input
          placeholder="Enter URL"
          defaultValue={existingEvidence?.[1] || ''}
          onChange={(e) => onUrlChange(e.target.value)}
          className="pl-8 bg-blue-50 dark:bg-gray-800"
        />
        <Link size={16} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
      </div> */}
    </div>
  );
}
