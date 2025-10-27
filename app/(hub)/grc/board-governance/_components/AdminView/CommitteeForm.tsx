'use client';

import { MultiSelect } from '@/components/Multiselect';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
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
import { Committee } from '@/lib/types/board-governance.types';
import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { BiSolidDashboard, BiSolidShield } from 'react-icons/bi';
import { HiUsers } from 'react-icons/hi';
import { HiClipboardDocumentCheck } from 'react-icons/hi2';

interface CommitteeFormProps {
  isOpen: boolean;
  onClose: () => void;
  committee?: Committee | null;
  onSubmit: (committeeData: Omit<Committee, 'id'> | Committee) => void;
}

export function CommitteeForm({ isOpen, onClose, committee, onSubmit }: CommitteeFormProps) {
  const isEdit = !!committee;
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
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isEdit && committee) {
      setFormData({
        name: committee.name,
        type: committee.type,
        icon: committee.icon,
        frequency: committee.frequency,
        chair: committee.chair,
        members: committee.members || [],
        confidentiality: committee.confidentiality,
        description: committee.description,
      });
      setErrors({});
    } else {
      // Reset for add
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
    }
  }, [isOpen, committee, isEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Committee name is required.';
    if (!formData.type) newErrors.type = 'Committee type is required.';
    if (!formData.chair) newErrors.chair = 'Chairperson is required.';
    if (!formData.description.trim()) newErrors.description = 'Description & purpose is required.';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      if (isEdit && committee) {
        onSubmit({ ...committee, ...formData });
      } else {
        onSubmit(formData);
      }
      setErrors({});
      onClose();
    }
  };

  const handleInputChange = (field: string, value: string | string[]) => {
    if (field === 'members') {
      const membersValue = Array.isArray(value) ? value : [];
      setFormData((prev) => ({ ...prev, [field]: membersValue }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const iconComponents = {
    Shield: <BiSolidShield className="h-8 w-8 text-primary" />,
    Users: <HiUsers className="h-8 w-8 text-primary" />,
    Dashboard: <BiSolidDashboard className="h-8 w-8 text-primary" />,
    'Document Check': <HiClipboardDocumentCheck className="h-8 w-8 text-primary" />,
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
          <DialogTitle>{isEdit ? 'Edit Committee' : 'Add New Committee'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">
              Committee Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter committee name"
              className={clsx({ 'border-red-500 focus-visible:ring-red-500': errors.name })}
            />
            {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">
              Committee Type <span className="text-red-500">*</span>
            </Label>
            <Select
              value={formData.type}
              onValueChange={(value) => handleInputChange('type', value)}
            >
              <SelectTrigger
                id="type"
                className={clsx('w-full', {
                  'border-red-500 focus-visible:ring-red-500': errors.type,
                })}
              >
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
            {errors.type && <p className="text-sm text-red-500">{errors.type}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="icon">Committee Icon</Label>
            <Select
              value={formData.icon}
              onValueChange={(value) => handleInputChange('icon', value)}
            >
              <SelectTrigger id="icon" className="w-full">
                <SelectValue placeholder="Select icon" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Shield">Shield</SelectItem>
                <SelectItem value="Users">Users</SelectItem>
                <SelectItem value="Dashboard">Dashboard</SelectItem>
                <SelectItem value="Document Check">Document Check</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="frequency">Meeting Frequency</Label>
            <Select
              value={formData.frequency}
              onValueChange={(value) => handleInputChange('frequency', value)}
            >
              <SelectTrigger id="frequency" className="w-full">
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
            <Label htmlFor="chair">
              Chairperson <span className="text-red-500">*</span>
            </Label>
            <Select
              value={formData.chair}
              onValueChange={(value) => handleInputChange('chair', value)}
            >
              <SelectTrigger
                id="chair"
                className={clsx('w-full', {
                  'border-red-500 focus-visible:ring-red-500': errors.chair,
                })}
              >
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
            {errors.chair && <p className="text-sm text-red-500">{errors.chair}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confidentiality">Confidentiality Level</Label>
            <Select
              value={formData.confidentiality}
              onValueChange={(value) => handleInputChange('confidentiality', value)}
            >
              <SelectTrigger id="confidentiality" className="w-full">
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
            <Label htmlFor="description">
              Description & Purpose <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Enter description and purpose"
              rows={4}
              className={clsx({ 'border-red-500 focus-visible:ring-red-500': errors.description })}
            />
            {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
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
                <div className="text-2xl font-bold">{formData.members?.length || 0}</div>
                <p className="text-xs text-muted-foreground">Members</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{isEdit ? 'Update Committee' : '+ Add Committee'}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
