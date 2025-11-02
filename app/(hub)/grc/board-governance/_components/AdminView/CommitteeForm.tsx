'use client';

import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { BiSolidDashboard, BiSolidShield } from 'react-icons/bi';
import { HiUsers } from 'react-icons/hi';
import { HiClipboardDocumentCheck } from 'react-icons/hi2';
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
import {
  committees,
  frequencyOptions,
  sampleChairs,
  sampleMembers,
  visibilityOptions,
} from '@/data/BoardGovernance';
import type { Committee } from '@/lib/types/board-governance.types';

interface CommitteeFormProps {
  isOpen: boolean;
  onClose: () => void;
  committee?: Committee | null;
  onSubmit: (committeeData: Omit<Committee, 'id'> | Committee) => void;
}

const icons = [
  { value: 'Shield', label: 'Shield' },
  { value: 'Users', label: 'Users' },
  { value: 'Dashboard', label: 'Dashboard' },
  { value: 'Document Check', label: 'Document Check' },
];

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

  const memberOptions = sampleMembers.map((name) => ({
    value: name,
    label: name,
  }));

  const selectedIcon = iconComponents[formData.icon as keyof typeof iconComponents] || null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="lg:max-w-2xl max-h-[90%] overflow-y-auto bg-bg-light border-border-muted">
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
              className={clsx('border-border-muted focus-visible:ring-0', {
                'border-red-500 focus-visible:ring-red-500': errors.name,
              })}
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
                className={clsx('w-full border-border-muted text-text-subtle', {
                  'border-red-500 focus-visible:ring-red-500': errors.type,
                })}
              >
                <SelectValue className="text-text-muted" placeholder="Select committee type" />
              </SelectTrigger>
              <SelectContent className="bg-bg-light border-border-subtle">
                {committees.map((item, i) => (
                  <SelectItem
                    key={i}
                    value={item.value}
                    className="cursor-pointer hover:text-primary"
                  >
                    {item.label}
                  </SelectItem>
                ))}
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
              <SelectTrigger id="icon" className="w-full border-border-muted text-text-subtle">
                <SelectValue className="text-text-muted" placeholder="Select icon" />
              </SelectTrigger>
              <SelectContent className="bg-bg-light border-border-subtle">
                {icons.map((icon, i) => (
                  <SelectItem
                    key={i}
                    value={icon.value}
                    className="cursor-pointer hover:text-primary"
                  >
                    {icon.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="frequency">Meeting Frequency</Label>
            <Select
              value={formData.frequency}
              onValueChange={(value) => handleInputChange('frequency', value)}
            >
              <SelectTrigger id="frequency" className="w-full border-border-muted text-text-subtle">
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent className="bg-bg-light border-border-subtle">
                {frequencyOptions.map((opt, i) => (
                  <SelectItem
                    key={i}
                    value={opt.value}
                    className="cursor-pointer hover:text-primary"
                  >
                    {opt.label}
                  </SelectItem>
                ))}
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
                className={clsx('w-full border-border-muted text-text-subtle', {
                  'border-red-500 focus-visible:ring-red-500': errors.chair,
                })}
              >
                <SelectValue placeholder="Select chairperson" />
              </SelectTrigger>
              <SelectContent className="bg-bg-light border-border-subtle">
                {sampleChairs.map((chair) => (
                  <SelectItem
                    key={chair}
                    value={chair}
                    className="cursor-pointer hover:text-primary"
                  >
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
              <SelectTrigger
                id="confidentiality"
                className="w-full border-border-muted text-text-muted"
              >
                <SelectValue placeholder="Select level" />
              </SelectTrigger>
              <SelectContent className="bg-bg-light border-border-subtle">
                {visibilityOptions.map((opt, i) => (
                  <SelectItem
                    key={i}
                    value={opt.value}
                    className="cursor-pointer hover:text-primary"
                  >
                    {opt.label}
                  </SelectItem>
                ))}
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
              className={clsx('border-border-muted focus-visible:ring-0', {
                'border-red-500 focus-visible:ring-red-500': errors.description,
              })}
            />
            {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
          </div>
          {/* Preview */}
          <div className="space-y-2">
            <Label>Preview</Label>
            <div className="border border-border-muted bg-primary/10 p-4 rounded-md flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-bg-3 rounded-lg"> {selectedIcon}</div>
                <div>
                  <h4 className="font-semibold">{formData.name || 'Committee Name'}</h4>
                  <p className="text-sm text-text-muted">
                    {formData.type || 'Type'} • {formData.frequency || 'Frequency'}
                  </p>
                  <p className="text-sm text-text-muted">
                    Chair: {formData.chair || 'Chairperson'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-semibold text-center">
                  {formData.members?.length || 0}
                </div>
                <p className="text-xs text-text-muted">Members</p>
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
