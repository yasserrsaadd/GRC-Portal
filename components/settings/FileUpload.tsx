'use client';

import type React from 'react';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils/index';

interface FileUploadProps {
  onFileSelected?: (file: File) => void;
  accept?: string;
  className?: string;
  placeholder?: string;
  fileName?: string;
}

export function FileUpload({
  onFileSelected,
  accept = "image/*",
  className,
  placeholder = "Click to upload or drag and drop",
  fileName,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [internalFileName, setInternalFileName] = useState<string>(fileName || "");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setInternalFileName(file.name);
      onFileSelected?.(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      const file = files[0];
      setInternalFileName(file.name);
      onFileSelected?.(file);
    }
  };

  return (
    <div className="space-y-2">
      <div
        className={cn(
          "border-2 border-dashed rounded-md flex flex-col items-center justify-center p-4 cursor-pointer transition-colors",
          isDragOver ? "border-teal-500 bg-teal-50" : "border-gray-300 hover:border-teal-500",
          className
        )}
        onClick={() => inputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <svg 
          className="w-8 h-8 text-gray-400 mb-2" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
          ></path>
        </svg>
        <p className="text-sm text-gray-500">{placeholder}</p>
        <p className="text-xs text-gray-400 mt-1">SVG, PNG, JPG, JPEG (max. 1MB)</p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={handleChange}
        />
      </div>

      {internalFileName && (
        <p className="text-xs text-gray-600">
          Selected file: <span className="font-medium">{internalFileName}</span>
        </p>
      )}
    </div>
  );
}