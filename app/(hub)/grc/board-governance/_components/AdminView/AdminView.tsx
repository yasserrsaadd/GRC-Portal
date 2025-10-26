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
import {
  Edit,
  FileCheck2,
  LayoutDashboard,
  Plus,
  Shield,
  Trash2,
  Users,
  Users2,
} from 'lucide-react';
import { useState } from 'react';
import { CommitteeForm } from './CommitteeForm';

interface Committee {
  id: string;
  name: string;
  type: string;
  icon: string;
  frequency: string;
  chair: string;
  members: string[];
  confidentiality: string;
  description: string;
}

function AdminView() {
  const [committees, setCommittees] = useState<Committee[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedCommittee, setSelectedCommittee] = useState<Committee | null>(null);
  const [committeeToDelete, setCommitteeToDelete] = useState<Committee | null>(null);

  const handleFormSubmit = (committeeData: Omit<Committee, 'id'> | Committee) => {
    if ('id' in committeeData) {
      // Edit mode
      setCommittees(committees.map((c) => (c.id === committeeData.id ? committeeData : c)));
    } else {
      // Add mode
      const committeeWithId = {
        ...committeeData,
        id: Date.now().toString(),
      };
      setCommittees([committeeWithId, ...committees]);
    }
    setSelectedCommittee(null);
  };

  const handleDeleteCommittee = () => {
    if (committeeToDelete) {
      setCommittees(committees.filter((c) => c.id !== committeeToDelete.id));
      setCommitteeToDelete(null);
      setIsDeleteDialogOpen(false);
    }
  };

  const openForm = (committee?: Committee | null) => {
    setSelectedCommittee(committee || null);
    setIsFormOpen(true);
  };

  const openDelete = (committee: Committee) => {
    setCommitteeToDelete(committee);
    setIsDeleteDialogOpen(true);
  };

  const iconComponents = {
    Shield: <Shield className="h-5 w-5" />,
    Users: <Users className="h-5 w-5" />,
    Dashboard: <LayoutDashboard className="h-5 w-5" />,
    'Document Check': <FileCheck2 className="h-5 w-5" />,
    Group: <Users2 className="h-5 w-5" />,
  };

  return (
    <>
      <div className="grid lg:grid-cols-[350px_1fr] gap-5">
        {/* Categories */}
        <div className="border-2 border-border-muted bg-bg-light p-5 rounded-md space-y-4">
          <Button
            variant="outline"
            className="w-full border-dashed border-border h-10"
            onClick={() => openForm()}
          >
            <Plus className="h-4 w-4 mr-2" />+ Add Committee
          </Button>
          <div className="space-y-3">
            {committees.map((committee) => {
              const Icon = iconComponents[committee.icon as keyof typeof iconComponents];
              return (
                <div
                  key={committee.id}
                  className="relative border border-border-muted bg-bg-light p-4 rounded-md flex items-center justify-between hover:bg-accent group"
                >
                  <div className="flex items-center space-x-3 flex-1">
                    {Icon}
                    <div>
                      <h4 className="font-semibold">{committee.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {committee.type} • {committee.frequency}
                      </p>
                      <p className="text-sm">Chair: {committee.chair}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{committee.members.length}</div>
                    <p className="text-xs text-muted-foreground">Members</p>
                  </div>
                  {/* Actions*/}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        openForm(committee);
                      }}
                    >
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        openDelete(committee);
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* All Documents */}
        <div className="border-2 border-border-muted bg-bg-light p-5 rounded-md">
          <h3>All Documents</h3>
        </div>
      </div>

      {/* Form Dialog */}
      <CommitteeForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedCommittee(null);
        }}
        committee={selectedCommittee}
        onSubmit={handleFormSubmit}
      />

      {/* Delete Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{committeeToDelete?.name}"? This action cannot be
              undone.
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
