'use client';

import { Button } from '@/components/ui/button';
import { FileCheck2, LayoutDashboard, Plus, Shield, Users, Users2 } from 'lucide-react';
import { useState } from 'react';
import { AddCommitteeForm } from './AddCommitteeForm';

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
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAddCommittee = (newCommittee: Omit<Committee, 'id'>) => {
    const committeeWithId = {
      ...newCommittee,
      id: Date.now().toString(), // Simple ID
    };
    setCommittees([committeeWithId, ...committees]);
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
        <h3>Categories</h3>
          <Button
            variant="outline"
            className="w-full border-dashed border-border h-10"
            onClick={() => setIsDialogOpen(true)}
          >
            <Plus className="h-4 w-4 mr-2" />Add Committee
          </Button>
          {/* Committees List */}
          <div className="space-y-3">
            {committees.map((committee) => {
              const Icon = iconComponents[committee.icon as keyof typeof iconComponents];
              return (
                <div
                  key={committee.id}
                  className="border border-border-muted bg-bg-light p-4 rounded-md flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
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
                </div>
              );
            })}
          </div>
        </div>

        {/* Main: All Documents */}
        <div className="border-2 border-border-muted bg-bg-light p-5 rounded-md">
          <h3>All Documents</h3>
          {/* Add content here later */}
        </div>
      </div>

      <AddCommitteeForm
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleAddCommittee}
      />
    </>
  );
}

export default AdminView;
