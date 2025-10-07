/* eslint-disable no-unused-vars */
"use client";
import React, { useRef, useCallback, useState, useEffect } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { cn } from "@/lib/utils";

type FileUploadProps = {
  onFileSelected?: (file: File | undefined) => void;
  accept?: string;
  className?: string;
  placeholder?: string;
  fileName?: string;
};

function FileUploadComponent({
  onFileSelected,
  accept = "*",
  className,
  placeholder = "Click to upload file",
  fileName,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [internalFileName, setInternalFileName] = useState<string>("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        setInternalFileName(file.name);
        onFileSelected?.(file);
      }
    },
    [onFileSelected]
  );

  useEffect(() => {
    if (mounted && !fileName) {
      setInternalFileName("");
      if (inputRef.current) inputRef.current.value = "";
    }
  }, [fileName, mounted]);

  if (!mounted) {
    return (
      <div
        className={cn(
          "border rounded-lg flex items-center gap-2 px-3 py-2 text-gray-500 bg-gray-50",
          className
        )}
      >
        <FiUploadCloud className="w-4 h-4" />
        <span className="truncate text-sm">{placeholder}</span>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <div
        className={cn(
          "border rounded-lg flex items-center gap-2 px-3 py-2 cursor-pointer text-gray-500 hover:bg-gray-50 transition",
          className
        )}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
      >
        <FiUploadCloud className="w-4 h-4" />
        <span className="truncate text-sm">{placeholder}</span>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={handleChange}
        />
      </div>

      {internalFileName && (
        <p className="text-xs text-gray-600 truncate">
          Uploaded:{" "}
          <span className="font-medium text-gray-800">{internalFileName}</span>
        </p>
      )}
    </div>
  );
}

FileUploadComponent.displayName = "FileUpload";
export const FileUpload = React.memo(FileUploadComponent);
