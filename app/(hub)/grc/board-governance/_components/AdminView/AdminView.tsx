'use client';

import { Edit, Plus, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { BiSolidDashboard, BiSolidShield } from 'react-icons/bi';
import { HiUsers } from 'react-icons/hi';
import { HiClipboardDocumentCheck, HiDocumentText } from 'react-icons/hi2';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import type { Committee, Document } from '@/lib/types/board-governance.types';
import { CommitteeForm } from './CommitteeForm';
import { DocumentsList } from './DocumentsList';
import { UploadDocumentForm } from './UploadDocumentForm';

function AdminView() {
  const [committees, setCommittees] = useState<Committee[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [selectedCommitteeId, setSelectedCommitteeId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedCommittee, setSelectedCommittee] = useState<Committee | null>(null);
  const [committeeToDelete, setCommitteeToDelete] = useState<Committee | null>(null);

  const selectedCommitteeObj = committees.find((c) => c.id === selectedCommitteeId) || null;
  const filteredDocuments = documents
    .filter(
      (doc) =>
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.description.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .filter((doc) => (selectedCommitteeId ? doc.committeeId === selectedCommitteeId : true));

  const totalDocs = documents.length;

  const handleFormSubmit = (committeeData: Omit<Committee, 'id'> | Committee) => {
    if ('id' in committeeData) {
      setCommittees((prev) => prev.map((c) => (c.id === committeeData.id ? committeeData : c)));
    } else {
      const newCommittee = { ...committeeData, id: Date.now().toString() } as Committee;
      setCommittees([newCommittee, ...committees]);
    }
    setSelectedCommittee(null);
  };

  const handleUploadDocument = (
    docData: Omit<Document, 'id' | 'size' | 'pages' | 'uploadDate'> & { file: File },
  ) => {
    const newDoc: Document = {
      ...docData,
      id: Date.now().toString(),
      size: docData.file.size / 1024,
      pages: Math.floor(Math.random() * 10) + 1,
      uploadDate: new Date(),
    };
    setDocuments([newDoc, ...documents]);
  };

  const handleDeleteDoc = (docId: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== docId));
  };

  const handleDeleteCommittee = () => {
    if (committeeToDelete) {
      setCommittees((prev) => prev.filter((c) => c.id !== committeeToDelete.id));
      if (selectedCommitteeId === committeeToDelete.id) {
        setSelectedCommitteeId(null);
      }
      setDocuments((prev) => prev.filter((d) => d.committeeId !== committeeToDelete.id));
      setCommitteeToDelete(null);
      setIsDeleteDialogOpen(false);
    }
  };

  const openForm = (committee?: Committee | null) => {
    setSelectedCommittee(committee || null);
    setIsFormOpen(true);
  };

  const openUpload = () => {
    if (selectedCommitteeObj) {
      setSelectedCommittee(selectedCommitteeObj);
      setIsUploadOpen(true);
    }
  };

  const openDelete = (committee: Committee) => {
    setCommitteeToDelete(committee);
    setIsDeleteDialogOpen(true);
  };

  const handleCommitteeClick = (id: string | null) => {
    setSelectedCommitteeId(id);
  };

  const iconComponents = {
    Shield: <BiSolidShield className="h-8 w-8 text-primary" />,
    Users: <HiUsers className="h-8 w-8 text-primary" />,
    Dashboard: <BiSolidDashboard className="h-8 w-8 text-primary" />,
    'Document Check': <HiClipboardDocumentCheck className="h-8 w-8 text-primary" />,
  };

  return (
    <>
      {/* Search Bar */}
      <div className="mb-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-subtle" />
          <Input
            placeholder="Search documents..."
            className="pl-10 focus-visible:ring-0 bg-bg-light border-2 border-border-muted py-5"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-[350px_1fr] gap-5">
        {/* Categories */}
        <div className="border-2 border-border-muted bg-bg-light p-5 rounded-md space-y-4 min-h-[600px]">
          <h4 className="font-semibold">Categories</h4>
          {/* all docs card */}
          <div
            className={`border border-border-muted bg-bg-light hover:border-primary hover:bg-[#E7F3F4] dark:hover:bg-transparent p-4 rounded-md flex items-center justify-between cursor-pointer transition-colors ${
              selectedCommitteeId === null
                ? 'border-primary bg-primary/10'
                : 'hover:border-primary hover:bg-[#E7F3F4] dark:hover:bg-transparent'
            }`}
            onClick={() => handleCommitteeClick(null)}
          >
            <div className="flex items-center space-x-3">
              <div className="bg-bg-3 p-2 rounded-md">
                <HiDocumentText className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold">All Documents</h4>
              </div>
            </div>
            <div className="w-7 h-7 rounded-full bg-bg-3 flex items-center justify-center text-black text-xs">
              {totalDocs}
            </div>
          </div>

          <div className="space-y-3">
            {committees.map((committee) => {
              const Icon = iconComponents[committee.icon as keyof typeof iconComponents];
              return (
                <div
                  key={committee.id}
                  className={`relative border border-border-muted bg-bg-light hover:border-primary hover:bg-[#E7F3F4] dark:hover:bg-transparent p-4 rounded-md flex items-center justify-between cursor-pointer hover:bg-accent group transition-colors ${
                    selectedCommitteeId === committee.id ? 'border-primary bg-primary/10' : ''
                  }`}
                  onClick={() => handleCommitteeClick(committee.id)}
                >
                  <div className="flex items-center space-x-3 flex-1">
                    <div className="p-2 bg-bg-3 rounded-md">{Icon}</div>
                    <div>
                      <h4 className="font-semibold">{committee.name}</h4>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="w-7 h-7 rounded-full bg-bg-3 flex justify-center items-center text-xs">
                      {documents.filter((d) => d.committeeId === committee.id).length}
                    </div>
                  </div>

                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-3 w-3 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        openForm(committee);
                      }}
                    >
                      <Edit className="h-1 w-1 text-primary" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-3 w-3 p-0 text-red-500 hover:text-red-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        openDelete(committee);
                      }}
                    >
                      <Trash2 className="h-1 w-1" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          <Button
            variant="outline"
            className="w-full border-dashed border-2 border-primary bg-[#E7F3F4] hover:bg-[#E7F3F4] hover:translate-y-0.5 h-10 text-primary hover:text-primary py-5"
            onClick={() => openForm()}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Committee
          </Button>
        </div>

        {/* Documents */}
        <div className="border-2 border-border-muted bg-bg-light p-5 rounded-md space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">
              {selectedCommitteeObj ? selectedCommitteeObj.name : 'All Documents'}
            </h3>
            {selectedCommitteeObj && (
              <Button onClick={openUpload} className="bg-blue-500 hover:bg-blue-600">
                + Upload Document
              </Button>
            )}
          </div>
          <DocumentsList
            documents={filteredDocuments}
            selectedCommittee={selectedCommitteeObj}
            onDelete={handleDeleteDoc}
            // onDownload={handleDownloadDoc}
          />
        </div>
      </div>

      {/* Committee Form Dialog */}
      <CommitteeForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedCommittee(null);
        }}
        committee={selectedCommittee}
        onSubmit={handleFormSubmit}
      />

      {/* Upload Dialog */}
      <UploadDocumentForm
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        selectedCommittee={selectedCommitteeObj}
        onUpload={handleUploadDocument}
      />

      {/* Delete Committee Confirmation */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="bg-bg-light border-border-muted">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogDescription className="text-[17px]">
              Are you sure you want to delete "{committeeToDelete?.name}"? This will also delete all
              associated documents.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex justify-between">
            <Button type="button" variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button type="button" variant="destructive" onClick={handleDeleteCommittee}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default AdminView;
