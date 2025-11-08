'use client';

import { Button } from '@/components/ui/button';
import { FileText, Eye, Download, X, Upload } from 'lucide-react';
import { PolicyManagementAPI, Attachment } from '@/lib/api/policy-management';
import { useEffect, useState } from 'react';
import { FileUpload } from '@/components/settings/FileUpload';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface PolicyAttachmentsProps {
  policyId: number;
  onAttachmentsChange?: () => void;
}

export function PolicyAttachments({ policyId, onAttachmentsChange }: PolicyAttachmentsProps) {
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [attachmentName, setAttachmentName] = useState('');

  useEffect(() => {
    fetchAttachments();
  }, [policyId]);

  const fetchAttachments = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await PolicyManagementAPI.getPolicy(policyId);

      if (!response.success || !response.data) {
        throw new Error('Failed to fetch policy attachments');
      }

      setAttachments(response.data.attachments || []);
    } catch (err) {
      console.error('Error fetching attachments:', err);
      setError(err instanceof Error ? err.message : 'Failed to load attachments');
    } finally {
      setIsLoading(false);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const getFileType = (filename: string): string => {
    const extension = filename.split('.').pop()?.toUpperCase();
    return extension || 'FILE';
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleUploadAttachment = async () => {
    if (!uploadFile) {
      alert('Please select a file to upload');
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('document', uploadFile);
      formData.append('name', attachmentName || uploadFile.name);

      const response = await PolicyManagementAPI.addPolicyAttachment(policyId, formData);

      if (!response.success) {
        throw new Error('Failed to upload attachment');
      }

      alert('Attachment uploaded successfully');
      
      // Refresh attachments list
      await fetchAttachments();
      
      // Call callback if provided
      onAttachmentsChange?.();

      // Close dialog and reset form
      setIsUploadDialogOpen(false);
      setUploadFile(null);
      setAttachmentName('');
    } catch (error) {
      console.error('Error uploading attachment:', error);
      alert(error instanceof Error ? error.message : 'Failed to upload attachment');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteAttachment = async (attachmentId: string, attachmentName: string) => {
    if (!confirm(`Are you sure you want to delete "${attachmentName}"?`)) {
      return;
    }

    try {
      const response = await PolicyManagementAPI.removeAttachment(attachmentId);

      if (!response.success) {
        throw new Error('Failed to delete attachment');
      }

      alert('Attachment deleted successfully');
      
      // Refresh attachments list
      await fetchAttachments();
      
      // Call callback if provided
      onAttachmentsChange?.();
    } catch (error) {
      console.error('Error deleting attachment:', error);
      alert(error instanceof Error ? error.message : 'Failed to delete attachment');
    }
  };

  const handleViewAttachment = (documentUrl: string) => {
    window.open(documentUrl, '_blank');
  };

  const handleDownloadAttachment = (documentUrl: string, filename: string) => {
    // Create a temporary link and trigger download
    const link = document.createElement('a');
    link.href = documentUrl;
    link.download = filename;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">Policy Attachments</h3>
        </div>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">Policy Attachments</h3>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">Policy Attachments</h3>
          <Button
            onClick={() => setIsUploadDialogOpen(true)}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 text-sm"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload Attachments
          </Button>
        </div>

        {/* Attachments List */}
        {attachments.length === 0 ? (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600">No attachments yet</p>
            <p className="text-xs text-gray-500 mt-1">
              Upload supporting documents for this policy
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {attachments.map((attachment) => (
              <div
                key={attachment.id}
                className="flex items-center justify-between py-3 px-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow"
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="p-2 bg-green-50 rounded">
                    <FileText className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-gray-900">{attachment.name}</h4>
                    <p className="text-xs text-gray-500">
                      {formatFileSize(attachment.size)} • {getFileType(attachment.name)} • {formatDate(attachment.uploaded_at)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-gray-400 hover:text-gray-600"
                    onClick={() => handleViewAttachment(attachment.document_url)}
                    title="View"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-gray-400 hover:text-gray-600"
                    onClick={() => handleDownloadAttachment(attachment.document_url, attachment.name)}
                    title="Download"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-red-400 hover:text-red-600"
                    onClick={() => handleDeleteAttachment(attachment.id, attachment.name)}
                    title="Delete"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Attachment Summary */}
        {attachments.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">
                Total: {attachments.length} attachment{attachments.length !== 1 ? 's' : ''}
              </span>
              <span className="text-gray-600">
                Size: {formatFileSize(attachments.reduce((sum, att) => sum + att.size, 0))}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Upload Dialog */}
      <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
        <DialogContent className="max-w-md bg-white p-6">
          <DialogHeader className="pb-4 border-b">
            <DialogTitle className="text-xl font-bold">Upload Attachment</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Attachment Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Attachment Name (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. GDPR Compliance Checklist"
                value={attachmentName}
                onChange={(e) => setAttachmentName(e.target.value)}
                className="w-full h-9 px-3 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                disabled={isUploading}
              />
              <p className="text-xs text-gray-500">
                Leave empty to use the file name
              </p>
            </div>

            {/* File Upload */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Select File <span className="text-red-500">*</span>
              </label>
              <FileUpload
                onFileSelected={(file) => setUploadFile(file)}
                accept="*"
                placeholder="Choose a file to upload"
                fileName={uploadFile?.name}
                className="p-3"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => {
                setIsUploadDialogOpen(false);
                setUploadFile(null);
                setAttachmentName('');
              }}
              className="px-4 h-9 text-sm"
              disabled={isUploading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleUploadAttachment}
              className="px-4 h-9 text-sm bg-green-600 hover:bg-green-700 text-white"
              disabled={isUploading || !uploadFile}
            >
              {isUploading ? 'Uploading...' : 'Upload'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}