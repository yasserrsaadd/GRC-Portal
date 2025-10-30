'use client';

import { Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { Committee } from '@/lib/types/board-governance.types';

interface UploadDocumentFormProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCommittee: Committee | null;
  onUpload: (docData: {
    name: string;
    description: string;
    file: File;
    committeeId: string;
  }) => void;
}

export function UploadDocumentForm({
  isOpen,
  onClose,
  selectedCommittee,
  onUpload,
}: UploadDocumentFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    file: null as File | null,
  });
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
  ];

  const processFile = (file: File) => {
    if (!allowedTypes.includes(file.type)) {
      alert('Supports PDF, DOC, DOCX, TXT files only.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      // alert('File size up to 10MB only');
      return;
    }
    setFormData((prev) => ({ ...prev, file }));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() && formData.file && selectedCommittee) {
      onUpload({
        name: formData.name,
        description: formData.description,
        file: formData.file,
        committeeId: selectedCommittee.id,
      });
      setFormData({ name: '', description: '', file: null });
      onClose();
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="lg:max-w-2xl max-h-[90%] overflow-y-auto bg-bg-light border-border-muted">
        <DialogHeader>
          <DialogTitle>Upload Document</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Document Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Enter document name (e.g, Audit Meeting - 30 Oct 2025)"
              required
              className="border-border-muted focus-visible:ring-0"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Enter description (optional)"
              rows={3}
              className="border-border-muted focus-visible:ring-0"
            />
          </div>

          <div className="space-y-2">
            <Label>Document File *</Label>
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
              }`}
              onClick={handleBrowseClick}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <Upload className="mx-auto h-8 w-8 text-gray-500 mb-2" />
              <p className="text-sm text-gray-500 mb-1">
                Drag and drop your file here, or click to browse
              </p>
              <p className="text-xs text-gray-400">Supports PDF, DOC, DOCX, TXT files up to 10MB</p>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={handleFileSelect}
                accept=".pdf,.doc,.docx,.txt"
              />
            </div>
            {formData.file && (
              <p className="text-sm text-green-600">Selected: {formData.file.name}</p>
            )}
          </div>

          {selectedCommittee && (
            <div className="border border-gray-200 rounded-md p-3">
              <p className="text-sm font-medium">Uploading to:</p>
              <p className="text-sm text-gray-600">{selectedCommittee.name}</p>
            </div>
          )}

          <div className="flex justify-between">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={!formData.name.trim() || !formData.file}>
              Upload
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
