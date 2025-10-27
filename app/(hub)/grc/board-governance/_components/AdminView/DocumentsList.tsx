'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Committee, Document } from '@/lib/types/board-governance.types';
import { Download, Eye, FileText, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface DocumentsListProps {
  documents: Document[];
  selectedCommittee: Committee | null;
  onDelete: (docId: string) => void;
  // onDownload: (doc: Document) => void;
}

export function DocumentsList({
  documents,
  selectedCommittee,
  onDelete,
  // onDownload,
}: DocumentsListProps) {
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [docToDelete, setDocToDelete] = useState<Document | null>(null);

  const handleView = (doc: Document) => {
    setSelectedDoc(doc);
    setViewDialogOpen(true);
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
      <div className="space-y-4">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="relative border border-border-muted bg-bg-light p-4 rounded-md flex items-start justify-between hover:bg-accent group"
          >
            <div className="flex items-start space-x-3">
              <FileText className="h-6 w-6 text-blue-500 mt-1 flex-shrink-0" />
              <div className="space-y-1">
                <h4 className="font-semibold">{doc.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {doc.description || 'No description'}
                </p>
                <div className="text-xs text-muted-foreground space-y-0.5">
                  <p>
                    {doc.uploadDate.toLocaleDateString('en-US', {
                      month: 'short',
                      day: '2-digit',
                      year: 'numeric',
                    })}
                  </p>
                  <p>{(doc.size / 1024).toFixed(1)} MB</p>
                  <p>{doc.pages} pages</p>
                </div>
                {selectedCommittee && (
                  <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800">
                    {selectedCommittee.name}
                  </span>
                )}
              </div>
            </div>
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0"
                onClick={() => handleView(doc)}
              >
                <Eye className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0"
                // onClick={() => onDownload(doc)}
              >
                <Download className="h-3 w-3" />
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

      {/* View Doc Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="bg-bg-light">
          <DialogHeader>
            <DialogTitle>View Document: {selectedDoc?.name}</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground">Document viewer</p>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="bg-bg-light">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogDescription>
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
