'use client';

import { useState } from 'react';
import { GrView } from 'react-icons/gr';
import { AiOutlineDownload } from 'react-icons/ai';
import { FileIcon } from 'lucide-react';
import Requests from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import { PolicyDetails } from '@/lib/types';
import { useAlertActions } from '@/context/alert-context';

interface Attachment {
  id: string | number;
  name: string;
  size: number;
  mimetype: string;
  updated_at: string;
}

interface DocumentsProps {
  policyDetails: PolicyDetails | null;
  onAttachmentsUpdate?: () => void;
}

export default function Documents({ policyDetails, onAttachmentsUpdate }: DocumentsProps) {
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState('');
  const [uploading, setUploading] = useState(false);
  const { addAlert } = useAlertActions();


  // ✅ Helper: format file size
  const formatFileSize = (sizeInBytes?: number): string => {
    if (!sizeInBytes) return 'Unknown size';
    const sizeInKB = sizeInBytes / 1024;
    const sizeInMB = sizeInKB / 1024;
    return sizeInMB >= 1 ? `${sizeInMB.toFixed(1)} MB` : `${sizeInKB.toFixed(1)} KB`;
  };

  // ✅ Helper: file type name
  const getFileTypeDisplay = (mimetype?: string): string => {
    const mimeToDisplay: Record<string, string> = {
      'application/pdf': 'PDF',
      'application/msword': 'DOC',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
      'text/plain': 'TXT',
    };
    return mimeToDisplay[mimetype || ''] || 'Unknown type';
  };

  // ✅ Upload handler
  const handleUpload = async () => {
    if (!selectedFile || !fileName || !policyDetails?.id) {
      addAlert({
        type: 'error',
        title: 'Error',
        description: 'Please select a file and enter a name.',
        duration: 3000
      });
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append('name', fileName);
      formData.append('document', selectedFile);

      const policyId = policyDetails.id;

      await Requests.PolicyManagement.addPolicyAttachment(policyId, formData);

      addAlert({
        type: 'success',
        title: 'Uploaded',
        description: 'Document uploaded successfully.',
        duration: 3000
      });

      setFileName('');
      setSelectedFile(null);
      setUploadDialogOpen(false);

      if (onAttachmentsUpdate) onAttachmentsUpdate();
    } catch (error) {
      console.error('Error uploading document:', error);
      addAlert({
        type: 'error',
        title: 'Upload Failed',
        description: 'An error occurred while uploading the file.',
        duration: 3000
      });
    } finally {
      setUploading(false);
    }
  };

  // ✅ Download handler
  const handleDownload = async (attachment: Attachment) => {
    const fileId = attachment.id.toString()
    try {
      const response = await Requests.DocVault.getDocument(fileId);

      const blob = new Blob([response]);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;

      const extMap: Record<string, string> = {
        'application/pdf': '.pdf',
        'application/msword': '.doc',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
        'text/plain': '.txt',
      };

      const fileExt = extMap[attachment.mimetype] || '';
      link.download = `${attachment.name}${fileExt}`;
      link.click();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading file:', error);
      addAlert({
        type: 'error',
        title: 'Download Failed',
        description: 'Could not download file.',
        duration: 3000
      });
    }
  };

  return (
    <div className="p-6 bg-background rounded-xl shadow space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Policy Attachments</h2>
        <Button onClick={() => setUploadDialogOpen(true)} className="bg-success hover:bg-success-hover">
          Upload Document
        </Button>
      </div>

      {/* Attachments List */}
      <div className="space-y-3">
        {policyDetails?.attachments && policyDetails.attachments.length > 0 ? (
          policyDetails.attachments.map((doc: Attachment) => (
            <div
              key={doc.id}
              className="border border-border rounded-lg px-4 py-3 flex justify-between items-center bg-background"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 flex items-center justify-center border rounded-full text-success">
                  <FileIcon size={18} />
                </div>
                <div>
                  <p className="font-medium">{doc.name}</p>
                  <div className="flex items-center text-sm text-muted-foreground gap-2">
                    <span>{formatFileSize(doc.size)}</span>
                    <span>•</span>
                    <span>{getFileTypeDisplay(doc.mimetype)}</span>
                    <span>•</span>
                    <span>
                      {new Date(doc.updated_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <GrView
                  className="text-muted-foreground hover:text-success-hover cursor-pointer transition"
                  size={22}
                />
                <AiOutlineDownload
                  className="text-muted-foreground hover:text-success-hover cursor-pointer transition"
                  size={22}
                  onClick={() => handleDownload(doc)}
                />
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <FileIcon size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium">No attachments found</p>
            <p className="text-sm">This policy doesn&apos;t have any attachments yet.</p>
          </div>
        )}
      </div>

      {/* Upload Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Upload Document</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Document Name <span className="text-destructive">*</span></Label>
              <Input
                placeholder="Enter document name"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Select Document <span className="text-destructive">*</span></Label>
              <Input
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className='cursor-pointer hover:bg-muted-foreground/10'
              />
            </div>
          </div>

          <DialogFooter className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setUploadDialogOpen(false)}
              disabled={uploading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleUpload}
              disabled={!selectedFile || !fileName || uploading}
            >
              {uploading ? <Spinner className="size-4" /> : 'Upload'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
