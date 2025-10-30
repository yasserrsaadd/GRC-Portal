'use client';
import type React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FaRegFolderOpen, FaXmark } from 'react-icons/fa6';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useAlert } from '@/context/alert-context';

interface UploadEvidenceProps {
  title?: string;
  description?: string;
  onFileSelect?: (file: File) => void;
}

function UploadEvidence({
  title = 'Upload evidence',
  description = 'AI will analyze these documents to identify value creation opportunities',
  onFileSelect,
}: UploadEvidenceProps) {
  const { addAlert } = useAlert();
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [isReject, setIsReject] = useState(false);

  const dropZoneRef = useRef<HTMLDivElement>(null);

  const validateFile = useCallback(
    (file: File) => {
      const maxSize = 4 * 1024 * 1024; // 4MB
      const allowedTypes = [
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'text/csv',
      ];

      if (file.size > maxSize) {
        addAlert({
          type: 'error',
          title: 'File Too Large',
          description: 'Max size is 4MB.',
        });
        return false;
      }

      if (!allowedTypes.includes(file.type)) {
        addAlert({
          type: 'error',
          title: 'Invalid File Type',
          description: 'Please upload .xlsx or .csv.',
        });
        return false;
      }

      return true;
    },
    [addAlert],
  );

  // Handle drop
  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
      setIsReject(false);

      if (e.dataTransfer?.files && e.dataTransfer.files[0]) {
        const newFile = e.dataTransfer.files[0];
        if (validateFile(newFile)) {
          setFile(newFile);
          addAlert({
            type: 'success',
            title: 'Success',
            description: 'File uploaded successfully.',
          });
          onFileSelect?.(newFile);
        } else {
          setIsReject(true);
          setTimeout(() => setIsReject(false), 1000);
        }
      }
    },
    [validateFile, addAlert, onFileSelect],
  );

  // Handle drag events
  const handleDragIn = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer?.items && e.dataTransfer.items.length > 0) {
      setDragActive(true);
    }
  }, []);

  const handleDragOut = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  }, []);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFile = e.target.files?.[0];
      if (selectedFile && validateFile(selectedFile)) {
        setFile(selectedFile);
        addAlert({
          type: 'success',
          title: 'Success',
          description: 'File uploaded successfully.',
        });
        onFileSelect?.(selectedFile);
      } else {
        setIsReject(true);
        setTimeout(() => setIsReject(false), 1000);
      }
      // Clear input value
      e.target.value = '';
    },
    [validateFile, addAlert, onFileSelect],
  );

  // Setup event listeners
  useEffect(() => {
    const dropZone = dropZoneRef.current;
    if (dropZone) {
      // Specific handlers for each event to match types precisely
      const dragenterHandler = (e: DragEvent) => handleDragIn(e);
      const dragoverHandler = (e: DragEvent) => handleDragIn(e);
      const dragleaveHandler = (e: DragEvent) => handleDragOut(e);
      const dropHandler = (e: DragEvent) => handleDrop(e);

      dropZone.addEventListener('dragenter', dragenterHandler);
      dropZone.addEventListener('dragover', dragoverHandler);
      dropZone.addEventListener('dragleave', dragleaveHandler);
      dropZone.addEventListener('drop', dropHandler);

      return () => {
        dropZone.removeEventListener('dragenter', dragenterHandler);
        dropZone.removeEventListener('dragover', dragoverHandler);
        dropZone.removeEventListener('dragleave', dragleaveHandler);
        dropZone.removeEventListener('drop', dropHandler);
      };
    }
  }, [handleDragIn, handleDragOut, handleDrop]);

  return (
    <Card className="mt-3 border-2 border-subtle shadow-none border-dashed rounded-lg bg-white dark:bg-bg-2 dark:text-white">
      <CardContent className="p-0">
        <div
          ref={dropZoneRef}
          className={`relative flex flex-col items-center justify-center min-h-[110px] gap-3 p-4 cursor-pointer ${
            dragActive
              ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-400'
              : 'border-gray-300 dark:border-gray-600'
          } ${isReject ? 'border-red-400 bg-red-50 dark:bg-red-900/20' : ''}`}
          onClick={() => document.getElementById('file-input')?.click()}
        >
          {/* Hidden file input */}
          <Input
            id="file-input"
            type="file"
            accept=".xlsx,.csv"
            className="hidden"
            onChange={handleFileSelect}
          />

          {/* Icons based on state */}
          <div className="text-center">
            {isReject ? (
              <FaXmark size={25} color="#ef4444" />
            ) : dragActive ? (
              <FaRegFolderOpen size={25} color="#3b82f6" />
            ) : (
              <FaRegFolderOpen size={25} color="#A8B7B8" />
            )}
          </div>

          {/* Text content */}
          <div className="text-center text-[13px] text-[#525252] dark:text-gray-300">
            {file ? (
              <p className="font-medium text-sm">{file.name}</p>
            ) : (
              <>
                <p className="font-medium mb-1">{title}</p>
                <span className="text-[10px] block">{description}</span>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default UploadEvidence;
