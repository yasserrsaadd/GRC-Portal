'use client';

import { FileUpload } from '@/components/settings/FileUpload';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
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
import { useAlertActions } from '@/context/alert-context';
import Requests from '@/lib/api';
import { useEffect, useState } from 'react';
import { fetchOrganizationUsers, getDropdownData } from './policyData';

interface CreatePolicyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPolicyCreated?: () => void;
}

export function CreatePolicyModal({ open, onOpenChange, onPolicyCreated }: CreatePolicyModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { addAlert } = useAlertActions();
  // Dynamic data from policyData
  const [organizationUsers, setOrganizationUsers] = useState<Array<{ value: string; label: string }>>([]);

  // Form state
  const [policyName, setPolicyName] = useState('');
  const [description, setDescription] = useState('');
  const [viewers, setViewers] = useState('');
  const [reviewers, setReviewers] = useState('');
  const [authors, setAuthors] = useState('');
  const [type, setType] = useState('');
  const [category, setCategory] = useState('');
  const [department, setDepartment] = useState('');
  const [compliance, setCompliance] = useState('');
  const [confidentiality, setConfidentiality] = useState<'Public' | 'Private' | 'Confidential' | ''>('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low' | ''>('');
  const [document, setDocument] = useState<File | null>(null);
  const [attachment, setAttachment] = useState<File | null>(null);

  // Fetch organization users on mount
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const users = await fetchOrganizationUsers();
        setOrganizationUsers(users);
      } catch (error) {
        addAlert({
          type: 'error',
          title: 'Data Fetch Error',
          description: `Failed to fetch company users: ${error}`,
          duration: 3000
        });
      }
    };
    loadUsers();
  }, [addAlert]);

  const handleSubmit = async () => {
    // Validate required fields
    if (!policyName.trim()) {
      addAlert({
        type: 'error',
        title: 'Validation Error',
        description: 'Policy name is required',
        duration: 3000
      });
      return;
    }

    if (!type || !category || !department || !compliance || !confidentiality || !priority) {
      addAlert({
        type: 'error',
        title: 'Validation Error',
        description: 'Please fill in all required fields',
        duration: 3000
      });
      return;
    }

    setIsLoading(true);

    try {
      // Create the policy
      const response = await Requests.PolicyManagement.createPolicy({
        title: policyName,
        description: description || '',
        type,
        category,
        department,
        compliance,
        confidentiality: confidentiality as 'Public' | 'Private' | 'Confidential',
        priority: priority as 'High' | 'Medium' | 'Low',
      });

      if (!response.success || !response.data) {
        throw new Error('Failed to create policy');
      }

      const createdPolicy = response.data;

      // Upload document as a release if provided
      if (document) {
        const releaseFormData = new FormData();
        releaseFormData.append('document', document);

        const releaseResponse = await Requests.PolicyManagement.addPolicyRelease(
          createdPolicy.id,
          releaseFormData
        );

        if (!releaseResponse.success) {
          console.error('Failed to upload document');
          addAlert({
            type: 'warning',
            title: 'Warning',
            description: 'Policy created but document upload failed',
            duration: 3000
          });
        }
      }

      // Upload attachment if provided
      if (attachment) {
        const attachmentFormData = new FormData();
        attachmentFormData.append('document', attachment);

        const attachmentResponse = await Requests.PolicyManagement.addPolicyAttachment(
          createdPolicy.id,
          attachmentFormData
        );

        if (!attachmentResponse.success) {
          console.error('Failed to upload attachment');
          addAlert({
            type: 'warning',
            title: 'Warning',
            description: 'Policy created but attachment upload failed',
            duration: 3000
          });
        }
      }

      addAlert({
        type: 'success',
        title: 'Success',
        description: 'Policy created successfully',
        duration: 3000
      });

      // Call callback if provided
      onPolicyCreated?.();

      // Reset form and close modal
      handleCancel();
    } catch (error) {
      console.error('Error creating policy:', error);
      addAlert({
        type: 'error',
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to create policy',
        duration: 3000
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setPolicyName('');
    setDescription('');
    setViewers('');
    setReviewers('');
    setAuthors('');
    setType('');
    setCategory('');
    setDepartment('');
    setCompliance('');
    setConfidentiality('');
    setPriority('');
    setDocument(null);
    setAttachment(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-background p-8 max-h-[85vh] overflow-y-auto">
        <DialogHeader className="pb-4 border-b border-border-main">
          <DialogTitle className="text-xl font-bold">Create Policy</DialogTitle>
        </DialogHeader>

        <div className="space-y-3 py-4">
          {/* Policy Name */}
          <div className="space-y-1.5">
            <Label htmlFor="policyName" className="text-xs font-medium text-muted-foreground">
              Policy Name <span className="text-danger">*</span>
            </Label>
            <Input
              id="policyName"
              placeholder="e.g. Data Protection and Privacy Policy"
              value={policyName}
              onChange={(e) => setPolicyName(e.target.value)}
              className="w-full h-9 text-sm"
              disabled={isLoading}
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="description" className="text-xs font-medium text-muted-foreground">
              Description
            </Label>
            <Input
              id="description"
              placeholder="Brief description of the policy"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-9 text-sm"
              disabled={isLoading}
            />
          </div>

          {/* Viewers */}
          <div className="space-y-1.5">
            <Label htmlFor="viewers" className="text-xs font-medium text-muted-foreground">
              Viewers
            </Label>
            <Select value={viewers} onValueChange={setViewers} disabled={isLoading}>
              <SelectTrigger className="w-full h-9 text-sm bg-background">
                <SelectValue placeholder="Select Viewers" />
              </SelectTrigger>
              <SelectContent className="bg-background">
                {organizationUsers.map((user) => (
                  <SelectItem key={user.value} value={user.value}>
                    {user.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Reviewers */}
          <div className="space-y-1.5">
            <Label htmlFor="reviewers" className="text-xs font-medium text-muted-foreground">
              Reviewers
            </Label>
            <Select value={reviewers} onValueChange={setReviewers} disabled={isLoading}>
              <SelectTrigger className="w-full h-9 text-sm bg-background">
                <SelectValue placeholder="Select Reviewers" />
              </SelectTrigger>
              <SelectContent className="bg-background">
                {organizationUsers.map((user) => (
                  <SelectItem key={user.value} value={user.value}>
                    {user.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Authors */}
          <div className="space-y-1.5">
            <Label htmlFor="authors" className="text-xs font-medium text-muted-foreground">
              Authors
            </Label>
            <Select value={authors} onValueChange={setAuthors} disabled={isLoading}>
              <SelectTrigger className="w-full h-9 text-sm bg-background">
                <SelectValue placeholder="Select Authors" />
              </SelectTrigger>
              <SelectContent className="bg-background">
                {organizationUsers.map((user) => (
                  <SelectItem key={user.value} value={user.value}>
                    {user.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Type and Category */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="type" className="text-xs font-medium text-muted-foreground">
                Type <span className="text-danger">*</span>
              </Label>
              <Select value={type} onValueChange={setType} disabled={isLoading}>
                <SelectTrigger className="w-full h-9 text-sm bg-background">
                  <SelectValue placeholder="Select Type" />
                </SelectTrigger>
                <SelectContent className="bg-background">
                  {getDropdownData('types').map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="category" className="text-xs font-medium text-muted-foreground">
                Category <span className="text-danger">*</span>
              </Label>
              <Select value={category} onValueChange={setCategory} disabled={isLoading}>
                <SelectTrigger className="w-full h-9 text-sm bg-background">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent className="bg-background">
                  {getDropdownData('categories').map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Department and Compliance */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="department" className="text-xs font-medium text-muted-foreground">
                Department <span className="text-danger">*</span>
              </Label>
              <Select value={department} onValueChange={setDepartment} disabled={isLoading}>
                <SelectTrigger className="w-full h-9 text-sm bg-background">
                  <SelectValue placeholder="Select Department" />
                </SelectTrigger>
                <SelectContent className="bg-background">
                  {getDropdownData('departments').map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="compliance" className="text-xs font-medium text-muted-foreground">
                Compliance <span className="text-danger">*</span>
              </Label>
              <Select value={compliance} onValueChange={setCompliance} disabled={isLoading}>
                <SelectTrigger className="w-full h-9 text-sm bg-background">
                  <SelectValue placeholder="Select Compliance" />
                </SelectTrigger>
                <SelectContent className="bg-background">
                  {getDropdownData('compliance').map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Confidentiality and Priority */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="confidentiality" className="text-xs font-medium text-muted-foreground">
                Confidentiality <span className="text-danger">*</span>
              </Label>
              <Select value={confidentiality} onValueChange={(val) => setConfidentiality(val as 'Public' | 'Private' | 'Confidential')} disabled={isLoading}>
                <SelectTrigger className="w-full h-9 text-sm bg-background">
                  <SelectValue placeholder="Select Confidentiality" />
                </SelectTrigger>
                <SelectContent className="bg-background">
                  {getDropdownData('confidentiality').map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="priority" className="text-xs font-medium text-muted-foreground">
                Priority <span className="text-red-500">*</span>
              </Label>
              <Select value={priority} onValueChange={(val) => setPriority(val as 'High' | 'Medium' | 'Low')} disabled={isLoading}>
                <SelectTrigger className="w-full h-9 text-sm bg-background">
                  <SelectValue placeholder="Select Priority" />
                </SelectTrigger>
                <SelectContent className="bg-background">
                  {getDropdownData('priority').map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Upload Document */}
          <div className="space-y-1.5">
            <Label htmlFor="document" className="text-xs font-medium text-muted-foreground">
              Upload Document
            </Label>
            <FileUpload
              onFileSelected={(file) => setDocument(file)}
              accept=".pdf,.doc,.docx,.txt"
              placeholder="Upload documents, logs, or screenshots"
              fileName={document?.name}
              className="p-3"
            />
          </div>

          {/* Upload Attachments */}
          <div className="space-y-1.5">
            <Label htmlFor="attachments" className="text-xs font-medium text-muted-foreground">
              Upload Attachments
            </Label>
            <FileUpload
              onFileSelected={(file) => setAttachment(file)}
              accept="*"
              placeholder="Upload Attachment"
              fileName={attachment?.name}
              className="p-3"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end gap-2 pt-4 border-t border-border-main mt-4">
          <Button
            variant="outline"
            onClick={handleCancel}
            className="px-4 h-9 text-sm"
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="px-4 h-9 text-sm bg-primary hover:bg-primary-hover text-primary-foreground"
            disabled={isLoading}
          >
            {isLoading ? 'Creating...' : 'Save'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}