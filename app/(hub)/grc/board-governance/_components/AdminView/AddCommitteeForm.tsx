'use client';

import { MultiSelect } from '@/components/Multiselect';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { FileCheck2, LayoutDashboard, Shield, Users, Users2 } from 'lucide-react';
import { useState } from 'react';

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

interface AddCommitteeFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (committee: Omit<Committee, 'id'>) => void;
}

export function AddCommitteeForm({ isOpen, onClose, onSubmit }: AddCommitteeFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    icon: '',
    frequency: '',
    chair: '',
    members: [] as string[],
    confidentiality: '',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.type && formData.chair && formData.description) {
      onSubmit(formData);
      setFormData({
        name: '',
        type: '',
        icon: '',
        frequency: '',
        chair: '',
        members: [],
        confidentiality: '',
        description: '',
      });
      onClose();
    }
  };

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const iconComponents = {
    Shield: <Shield className="h-5 w-5" />,
    Users: <Users className="h-5 w-5" />,
    Dashboard: <LayoutDashboard className="h-5 w-5" />,
    'Document Check': <FileCheck2 className="h-5 w-5" />,
    Group: <Users2 className="h-5 w-5" />,
  };

  const sampleChairs = ['Aya Marei', 'Ahmed Ali', 'Alaa Ahmed', 'Mohamed Hassan'];
  const sampleMembers = ['Aya Marei', 'Mohamed Ali', 'Alaa Mohamed', 'Mohamed Hassan'];

  const memberOptions = sampleMembers.map((name) => ({
    value: name,
    label: name,
  }));

  const selectedIcon = iconComponents[formData.icon as keyof typeof iconComponents] || null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="lg:max-w-2xl max-h-[90%] overflow-y-auto bg-bg-light">
        <DialogHeader>
          <DialogTitle>Add New Committee</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Committee Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter committee name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Committee Type *</Label>
            <Select
              value={formData.type}
              onValueChange={(value) => handleInputChange('type', value)}
            >
              <SelectTrigger id="type">
                <SelectValue placeholder="Select committee type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Audit Committee">Audit Committee</SelectItem>
                <SelectItem value="HR Committee">HR Committee</SelectItem>
                <SelectItem value="Operations Committee">Operations Committee</SelectItem>
                <SelectItem value="Governance Committee">Governance Committee</SelectItem>
                <SelectItem value="Finance Committee">Finance Committee</SelectItem>
                <SelectItem value="General Committee">General Committee</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="icon">Committee Icon</Label>
            <Select
              value={formData.icon}
              onValueChange={(value) => handleInputChange('icon', value)}
            >
              <SelectTrigger id="icon">
                <SelectValue placeholder="Select icon" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Shield">Shield</SelectItem>
                <SelectItem value="Users">Users</SelectItem>
                <SelectItem value="Dashboard">Dashboard</SelectItem>
                <SelectItem value="Document Check">Document Check</SelectItem>
                <SelectItem value="Group">Group</SelectItem>
              </SelectContent>
            </Select>
            {selectedIcon && (
              <div className="flex items-center space-x-2 mt-2">
                <span>Preview:</span>
                {selectedIcon}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="frequency">Meeting Frequency</Label>
            <Select
              value={formData.frequency}
              onValueChange={(value) => handleInputChange('frequency', value)}
            >
              <SelectTrigger id="frequency">
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Monthly">Monthly</SelectItem>
                <SelectItem value="Quarterly">Quarterly</SelectItem>
                <SelectItem value="Annually">Annually</SelectItem>
                <SelectItem value="Bi-weekly">Bi-weekly</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="chair">Chairperson *</Label>
            <Select
              value={formData.chair}
              onValueChange={(value) => handleInputChange('chair', value)}
            >
              <SelectTrigger id="chair">
                <SelectValue placeholder="Select chairperson" />
              </SelectTrigger>
              <SelectContent>
                {sampleChairs.map((chair) => (
                  <SelectItem key={chair} value={chair}>
                    {chair}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confidentiality">Confidentiality Level</Label>
            <Select
              value={formData.confidentiality}
              onValueChange={(value) => handleInputChange('confidentiality', value)}
            >
              <SelectTrigger id="confidentiality">
                <SelectValue placeholder="Select level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Public">Public</SelectItem>
                <SelectItem value="Internal">Internal</SelectItem>
                <SelectItem value="Confidential">Confidential</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="members">Committee Members</Label>
            <MultiSelect
              onChange={(value) => handleInputChange('members', value)}
              value={formData.members}
              data={memberOptions}
              placeholder="Select members..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description & Purpose *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Enter description and purpose"
              rows={4}
            />
          </div>

          {/* Preview */}
          <div className="space-y-2">
            <Label>Preview</Label>
            <div className="border border-border-muted bg-bg-light p-4 rounded-md flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {selectedIcon}
                <div>
                  <h4 className="font-semibold">{formData.name || 'Committee Name'}</h4>
                  <p className="text-sm text-muted-foreground">
                    {formData.type || 'Type'} • {formData.frequency || 'Frequency'}
                  </p>
                  <p className="text-sm">Chair: {formData.chair || 'Chairperson'}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">{formData.members.length || 0}</div>
                <p className="text-xs text-muted-foreground">Members</p>
              </div>
            </div>
          </div>

          <DialogFooter className="flex justify-between">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Add Committee</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
