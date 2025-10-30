'use client';

import { Download, Eye, FileText, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Committee, Document } from '@/lib/types/board-governance.types';
import { DocumentDetailsDialog } from './DocumentDetailsDialog';

interface DocumentsListProps {
  documents: Document[];
  selectedCommittee: Committee | null;
  onDelete: (docId: string) => void;
  onDownload?: (doc: Document) => void;
  onView?: (doc: Document) => void;
}

export function DocumentsList({
  documents,
  selectedCommittee,
  onDelete,
  onDownload,
  onView,
}: DocumentsListProps) {
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [docToDelete, setDocToDelete] = useState<Document | null>(null);

  const handleView = (doc: Document) => {
    setSelectedDoc(doc);
    setDetailsDialogOpen(true);
  };

  const handleDeleteClick = (doc: Document) => {
    setDocToDelete(doc);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (docToDelete) {
      onDelete(docToDelete.id);
      setDocToDelete(null);
    }
    setDeleteDialogOpen(false);
  };

  if (documents.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <FileText className="mx-auto h-12 w-12 mb-4 opacity-50" />
        <h3 className="text-lg font-semibold mb-2">No documents yet</h3>
        <p className="mb-4">Get started by uploading your first document.</p>
      </div>
    );
  }

  return (
    <>
      {/* Docs */}
      <div className="space-y-4">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="relative border-2 cursor-pointer hover:bg-primary/5 border-border-muted bg-bg-light p-4 rounded-md flex items-start justify-between hover:bg-accent group"
          >
            <div className="flex items-start space-x-3">
              <div className="border-2 border-border-muted p-2 rounded-full flex justify-center items-center w-12 h-12">
                <FileText className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              </div>
              <div className="space-y-1">
                <h4 className="font-semibold text-xl">{doc.name}</h4>
                <div className="flex items-center gap-2 text-text-muted">
                  <p className="text-sm text-muted-foreground">
                    {doc.description || 'No description'}
                  </p>
                  <span>•</span>
                  <p>
                    {doc.uploadDate.toLocaleDateString('en-US', {
                      month: 'short',
                      day: '2-digit',
                      year: 'numeric',
                    })}
                  </p>
                  <span>•</span>
                  <p>{(doc.size / 1024).toFixed(1)} MB</p>
                  <span>•</span>
                  <p>{doc.pages} pages</p>
                </div>

                <span className="inline-flex items-center px-4 py-2 rounded-md text-xs font-medium bg-blue-100 text-blue-800">
                  Unread
                </span>
              </div>
            </div>
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 text-primary hover:text-primary"
                onClick={() => handleView(doc)}
              >
                <Eye className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0"
                onClick={() => onDownload?.(doc)}
              >
                <Download className="h-3 w-3 text-primary" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                onClick={() => handleDeleteClick(doc)}
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Document Details Dialog */}
      <DocumentDetailsDialog
        open={detailsDialogOpen}
        onOpenChange={setDetailsDialogOpen}
        document={selectedDoc}
        onDownload={onDownload}
        onView={onView}
      />

      {/* Delete Confirmation */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="bg-bg-light border-border-muted">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogDescription className="text-[16px]">
              Are you sure you want to delete "{docToDelete?.name}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex justify-between">
            <Button type="button" variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button type="button" variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
