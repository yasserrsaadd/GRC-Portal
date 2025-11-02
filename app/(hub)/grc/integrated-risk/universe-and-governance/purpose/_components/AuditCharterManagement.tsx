

import { X } from 'lucide-react';
import { type ChangeEvent, useCallback, useState } from 'react';
import { BiSolidFilePdf } from 'react-icons/bi';
import { FaRegFileAlt } from "react-icons/fa";
import { FaRegFolderOpen } from "react-icons/fa6";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AIRecommendations } from '@/public/assets/ImageSVG';

// Types
interface UploadedFile {
  name: string;
  size: number;
  type: string;
  uploadDate: string;
  isFromAPI: boolean;
  file?: File;
  url?: string;
}

interface UserOption {
  value: string;
  label: string;
}

interface AuditCharterManagementProps {
  charterStatus: string;
  approvingAuthority: string;
  nextReviewDate: string;
  uploadedFile: UploadedFile | null;
  usersOptions: UserOption[];
  onCharterStatusChange: (value: string) => void;
  onApprovingAuthorityChange: (value: string) => void;
  onNextReviewDateChange: (value: string) => void;
  onUploadedFileChange: (file: UploadedFile | null) => void;
}

export default function AuditCharterManagement({
  charterStatus,
  approvingAuthority,
  nextReviewDate,
  uploadedFile,
  usersOptions,
  onCharterStatusChange,
  onApprovingAuthorityChange,
  onNextReviewDateChange,
  onUploadedFileChange
}: AuditCharterManagementProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  // Handle file upload
  const handleFileUpload = useCallback((file: File) => {
    if (file) {
      const fileData: UploadedFile = {
        name: file.name,
        size: file.size,
        type: file.type,
        uploadDate: new Date().toLocaleDateString('EN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        }),
        isFromAPI: false,
        file: file
      };
      onUploadedFileChange(fileData);
    }
  }, [onUploadedFileChange]);

  // Handle drag events
  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, [handleFileUpload]);

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const removeFile = () => {
    onUploadedFileChange(null);
  };

  const handleFileDownload = () => {
    if (uploadedFile?.url && uploadedFile.isFromAPI) {
      window.open(uploadedFile.url, '_blank');
    }
  };

  return (
    <div className="mx-auto p-6">
      <div className="bg-white dark:bg-[#1E1E1E] rounded-lg border border-gray-200 p-6">
        {/* Header */}
        <div className="flex items-center mb-6 text-[#07838F]">
          <div className="flex items-center justify-center rounded mr-2">
            <FaRegFileAlt className='w-5 h-5' />
          </div>
          <h1 className="text-xl font-semibold">Audit Charter Management</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Current Charter Document */}
          <div>
            <h2 className="text-sm font-medium text-gray-700 mb-4">Current Charter Document</h2>

            {!uploadedFile ? (
              <div
                className={`border-2 border-dashed rounded-lg p-2 text-center transition-colors ${
                  isDragOver
                    ? 'border-teal-400 bg-teal-50'
                    : 'border-gray-300 bg-[#E8E7EA4D] hover:border-gray-400'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <Input
                  type="file"
                  id="fileInput"
                  className="hidden"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileInputChange}
                />

                <label htmlFor="fileInput" className="cursor-pointer block">
                  <FaRegFolderOpen className="mx-auto h-6 w-6 text-gray-400 mb-1" />
                  <p className="text-sm text-gray-500 mb-1">Choose Charter File</p>
                 
                </label>
              </div>
            ) : (
              <div className="bg-[#E6F7EA] text-[#0C531B] rounded-lg p-4 border border-green-200">
                <div className="flex items-center justify-between">
                  <div 
                    className={`flex items-center gap-3 ${uploadedFile.isFromAPI ? "cursor-pointer" : ""}`}
                    onClick={uploadedFile.isFromAPI ? handleFileDownload : undefined}
                  >
                    <BiSolidFilePdf className="w-10 h-10 text-red-600" />
                    <div>
                      <p className="text-sm font-medium">{uploadedFile.name}</p>
                      <p className="text-xs text-gray-600">
                        {uploadedFile.isFromAPI ? 'Loaded from system' : 'Uploaded successfully'}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={removeFile}
                    className="text-red-500 hover:text-red-700 transition-colors p-1"
                    title="Delete File"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
            )}

            {/* File Info Box */}
            {!uploadedFile ? (
              <div className="bg-[#E6F7EA] mt-4 text-[#0C531B] rounded-lg p-4 flex items-center gap-3">
                <BiSolidFilePdf className="w-8 h-8 text-red-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Supported formats: PDF, DOC, DOCX</p>
                  <p className="text-xs text-gray-600">Max file size: 10MB</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium">Date</p>
                  <p className="text-xs text-gray-600">{new Date().toLocaleDateString()}</p>
                </div>
              </div>
            ) : (
              <div
                className={`bg-[#E6F7EA] text-[#0C531B] mt-4 rounded-lg p-4 flex items-center gap-3 ${
                  uploadedFile.isFromAPI ? 'cursor-pointer hover:bg-[#d4f4d9]' : ''
                }`}
                onClick={uploadedFile.isFromAPI ? handleFileDownload : undefined}
              >
                <BiSolidFilePdf className="w-8 h-8 text-red-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{uploadedFile.name}</p>
                  <p className="text-xs text-gray-600">
                    {uploadedFile.isFromAPI ? 'Click to download' : 'Ready for submission'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium">
                    {uploadedFile.isFromAPI ? 'Updated' : 'Uploaded'}
                  </p>
                  <p className="text-xs text-gray-600">{uploadedFile.uploadDate}</p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Charter Status */}
          <div>
            <h2 className="text-sm font-medium text-gray-700 mb-4">Charter Status</h2>

            {/* shadcn/ui Select */}
            <Select value={charterStatus} onValueChange={onCharterStatusChange}>
              <SelectTrigger className="w-full mb-4 bg-white dark:bg-[#1E1E1E]">
                <SelectValue placeholder="Pick status" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-[#1E1E1E] border border-gray-200 shadow-lg">
                <SelectItem value="Draft" className="cursor-pointer hover:bg-gray-100">Draft</SelectItem>
                <SelectItem value="Pending" className="cursor-pointer hover:bg-gray-100">Pending</SelectItem>
                <SelectItem value="Reviewing" className="cursor-pointer hover:bg-gray-100">Reviewing</SelectItem>
                <SelectItem value="Approved" className="cursor-pointer hover:bg-gray-100">Approved</SelectItem>
              </SelectContent>
            </Select>

            <div className="bg-[#E6F7EA] rounded-md p-4 mb-6 border border-green-200">
              <p className="text-sm text-[#07838F] font-medium">
                Charter must be formally approved by the Board or Audit Committee to meet GIAS 1000 requirements.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section - Approved By & Next Review Date */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6 pt-6 ">
          {/* Approved By */}
          <div>
            <Label htmlFor="approving-authority" className="text-sm font-medium text-gray-700 mb-2">
              Approved By
            </Label>
            <Select value={approvingAuthority} onValueChange={onApprovingAuthorityChange}>
              <SelectTrigger id="approving-authority" className="w-full mt-2 bg-white dark:bg-[#1E1E1E]">
                <SelectValue placeholder="Select owner..." />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-[#1E1E1E] border border-gray-200 shadow-lg max-h-[300px]">
                {usersOptions.map((user) => (
                  <SelectItem key={user.value} value={user.value} className="cursor-pointer hover:bg-gray-100">
                    {user.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Next Review Date */}
          <div>
            <Label htmlFor="review-date" className="text-sm font-medium text-gray-700 mb-2">
              Next Review Date
            </Label>
            <Input 
              id="review-date"
              type="date"
              value={nextReviewDate}
              onChange={(e: ChangeEvent<HTMLInputElement>) => onNextReviewDateChange(e.target.value)}
              className="w-full mt-2"
            />
          </div>
        </div>

        {/* Best Practice Banner */}
        <div className="mt-6 bg-gradient-to-r from-[#2C5A8C] via-[#1C889C] to-[#13B1A8] text-white border border-teal-200 rounded-md p-4">
          <div className="flex items-center gap-3">
            <AIRecommendations />
            <p className="text-sm">
              <span className="font-medium">Best practice:</span> Review charter annually or when significant organisational changes occur.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}