import { Download, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { Document } from '@/lib/types/board-governance.types';

interface DocumentDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  document: Document | null;
  onDownload?: (doc: Document) => void;
  onView?: (doc: Document) => void;
}

export function DocumentDetailsDialog({
  open,
  onOpenChange,
  document,
  onDownload,
  onView,
}: DocumentDetailsDialogProps) {
  if (!document) return null;

  const getStatusBadgeColor = (status?: string) => {
    const s = status?.toLowerCase() || 'active';
    if (s === 'urgent') return 'bg-red-100 text-red-800';
    if (s === 'pending') return 'bg-yellow-100 text-yellow-800';
    return 'bg-green-100 text-green-800';
  };

  const getConfidentialityBadgeColor = (confidentiality?: string) => {
    const c = confidentiality?.toLowerCase() || 'standard';
    if (c === 'confidential' || c === 'private') return 'bg-purple-100 text-purple-800';
    if (c === 'public') return 'bg-blue-100 text-blue-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-bg-light lg:max-w-2xl border-border-muted">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">{document.name}</DialogTitle>
          <div className="flex items-center gap-3 text-sm text-muted-foreground pt-2 flex-wrap text-text-muted">
            <span>{document.category || 'General'} Committee</span>
            <span>•</span>
            <span>{document.pages} pages</span>
            <span>•</span>
            <span>{(document.size / 1024).toFixed(1)} KB</span>
            <span>•</span>
            <span>by {document.uploadedBy || 'Unknown'}</span>
          </div>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Document Information */}
          <div className="border border-border-muted rounded-lg p-4">
            <h3 className="font-semibold mb-3">Document Information</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Status:</span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeColor(document.status)}`}
                >
                  {document.status || 'Active'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Confidentiality:</span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getConfidentialityBadgeColor(document.confidentiality)}`}
                >
                  {document.confidentiality || 'Standard'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Upload Date:</span>
                <span className="text-sm font-medium">
                  {document.uploadDate.toLocaleDateString('en-US', {
                    month: 'short',
                    day: '2-digit',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Reading Deadline:</span>
                <span className="text-sm font-medium">
                  {document.readingDeadline
                    ? document.readingDeadline.toLocaleDateString('en-US', {
                        month: 'short',
                        day: '2-digit',
                        year: 'numeric',
                      })
                    : 'No deadline'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Category:</span>
                <span className="text-sm font-medium">{document.category || 'General'}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="border border-border-muted rounded-lg p-4">
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-sm text-muted-foreground">
              {document.description || 'No description provided'}
            </p>
          </div>

          {/* Tags */}
          <div className="border border-border-muted rounded-lg p-4">
            <h3 className="font-semibold mb-2">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {document.tags && document.tags.length > 0 ? (
                document.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    {tag}
                  </span>
                ))
              ) : (
                <span className="text-sm text-muted-foreground">No tags</span>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button className="flex-1" onClick={() => onView?.(document)}>
              <Eye className="h-4 w-4 " />
              View Document
            </Button>
            <Button
              className="flex-1 border-primary text-primary hover:text-primary"
              variant="outline"
              onClick={() => onDownload?.(document)}
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
