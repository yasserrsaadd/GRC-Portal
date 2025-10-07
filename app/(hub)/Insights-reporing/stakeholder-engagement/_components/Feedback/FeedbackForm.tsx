'use client';

import * as React from 'react';
import { useAlert } from '@/context/alert-context';
import { Button } from '@/components/common';
import {
  INPUT_CLASS,
  SELECT_CONTENT_CLASS,
  SELECT_ITEM_CLASS,
  SELECT_TRIGGER_CLASS,
  TEXT_AREA_CLASS,
} from '../../utils/styles';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

interface FeedbackFormProps {
  onClose: () => void;
}

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

function FeedbackForm({ onClose }: FeedbackFormProps) {
  const { addAlert } = useAlert();
  const [isSubmiting, setIsSubmiting] = React.useState(false);
  const [formData, setFormData] = React.useState({
    summary: '',
    type: '',
    team: '',
    assignedTo: '',
    source: '',
    category: '',
    details: '',
    followUpDueAt: '',
    contact: {
      name: '',
      phone: '',
      email: '',
    },
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      contact: { ...prev.contact, [name]: value },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmiting(true);

    const payload = {
      summary: formData.summary,
      type: formData.type || null,
      team: formData.team || null,
      assignedTo: formData.assignedTo || null,
      source: formData.source || null,
      category: formData.category || null,
      details: formData.details,
      followUpDueAt: formData.followUpDueAt ? new Date(formData.followUpDueAt).toISOString() : null,
      contact: {
        name: formData.contact.name,
        phone: formData.contact.phone || null,
        email: formData.contact.email || null,
      },
    };

    try {
      const response = await fetch(`${API_URL}/feedbacks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        addAlert({
          type: 'success',
          title: 'Success',
          description: 'Feedback added successfully',
        });

        setFormData({
          summary: '',
          type: '',
          team: '',
          assignedTo: '',
          source: '',
          category: '',
          details: '',
          followUpDueAt: '',
          contact: {
            name: '',
            phone: '',
            email: '',
          },
        });
        onClose();
      } else {
        let errorMessage = 'Failed to submit feedback';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch {}
        addAlert({
          type: 'error',
          title: 'Submission Error',
          description: errorMessage,
        });
      }
    } catch (error) {
      addAlert({
        type: 'error',
        title: 'Network Error',
        description: 'An error occurred while submitting the form. Please try again later.',
      });
    } finally {
      setIsSubmiting(false);
    }
  };

  const typeOptions = [
    { value: 'complaint', label: 'Complaint' },
    { value: 'suggestion', label: 'Suggestion' },
    { value: 'praise', label: 'Praise' },
    { value: 'question', label: 'Question' },
    { value: 'bug-report', label: 'Bug Report' },
    { value: 'other', label: 'Other' },
  ];

  const teamOptions = [
    { value: 'it-security', label: 'IT Security' },
    { value: 'ehs', label: 'EHS' },
    { value: 'facilities', label: 'Facilities' },
    { value: 'risk-management', label: 'Risk Management' },
    {
      value: 'finance-internal-audit',
      label: 'Finance Internal Audit',
    },
    { value: 'esg-team', label: 'ESG Team' },
    { value: 'legal-compliance', label: 'Legal Compliance' },
    { value: 'safeguarding', label: 'Safeguarding' },
    { value: 'insurance', label: 'Insurance' },
    { value: 'executive-hs', label: 'Executive HS' },
    { value: 'customer-success', label: 'Customer Success' },
  ];

  const assignedToOptions = [
    { value: 'product team', label: 'Product Team' },
    { value: 'customer success', label: 'Customer Success' },
  ];

  const sourceOptions = [
    { value: 'customer-survey', label: 'Customer Survey' },
    { value: 'customer-email', label: 'Customer Email' },
  ];

  const categoryOptions = [
    { value: 'general-inquiry', label: 'General Inquiry' },
    { value: 'complaint-concern', label: 'Complaint Concern' },
    { value: 'suggestion-idea', label: 'Suggestion Idea' },
    { value: 'praise-positive', label: 'Praise Positive' },
    {
      value: 'esg-environmental-impact',
      label: 'ESG Environmental Impact',
    },
    {
      value: 'esg-social-responsibility',
      label: 'ESG Social Responsibility',
    },
    {
      value: 'esg-governance-ethics',
      label: 'ESG Governance Ethics',
    },
    {
      value: 'supply-chain-vendor-risk',
      label: 'Supply Chain Vendor Risk',
    },
    { value: 'whistleblowing-fraud', label: 'Whistleblowing Fraud' },
    {
      value: 'whistleblowing-corruption',
      label: 'Whistleblowing Corruption',
    },
    {
      value: 'whistleblowing-ethics-breach',
      label: 'Whistleblowing Ethics Breach',
    },
    {
      value: 'whistleblowing-esg-misrepresentation',
      label: 'Whistleblowing ESG Misrepresentation',
    },
  ];

  return (
    <div className="max-h-[70vh] overflow-y-auto p-2">
      <form onSubmit={handleSubmit} className="space-y-5 mt-3">
        <div className="flex flex-col gap-2">
          <Label htmlFor="summary" className="text-secondery">
            Feedback Summary
          </Label>
          <Input
            required
            id="summary"
            name="summary"
            type="text"
            value={formData.summary}
            onChange={handleInputChange}
            disabled={isSubmiting}
            placeholder="Enter feedback summary"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="type" className="text-secondery">
              Feedback Type
            </Label>
            <Select
              name="type"
              onValueChange={(value) => handleSelectChange('type', value)}
              disabled={isSubmiting}
              required
            >
              <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                <SelectValue placeholder="Select feedback type" />
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLASS}>
                {typeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value} className={SELECT_ITEM_CLASS}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="team" className="text-secondery">
              Team
            </Label>
            <Select
              name="team"
              onValueChange={(value) => handleSelectChange('team', value)}
              disabled={isSubmiting}
              required
            >
              <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                <SelectValue placeholder="Select team" />
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLASS}>
                {teamOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value} className={SELECT_ITEM_CLASS}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="assignedTo" className="text-secondery">
              Assigned to
            </Label>
            <Select
              name="assignedTo"
              onValueChange={(value) => handleSelectChange('assignedTo', value)}
              disabled={isSubmiting}
              required
            >
              <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                <SelectValue placeholder="Select assigned to" />
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLASS}>
                {assignedToOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value} className={SELECT_ITEM_CLASS}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="source" className="text-secondery">
              Source
            </Label>
            <Select
              name="source"
              onValueChange={(value) => handleSelectChange('source', value)}
              disabled={isSubmiting}
              required
            >
              <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                <SelectValue placeholder="Select source" />
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLASS}>
                {sourceOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value} className={SELECT_ITEM_CLASS}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="category" className="text-secondery">
              Category
            </Label>
            <Select
              name="category"
              onValueChange={(value) => handleSelectChange('category', value)}
              disabled={isSubmiting}
              required
            >
              <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLASS}>
                {categoryOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value} className={SELECT_ITEM_CLASS}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="followUpDueAt" className="text-secondery">
              Follow-up Due Date
            </Label>
            <Input
              id="followUpDueAt"
              name="followUpDueAt"
              type="date"
              value={formData.followUpDueAt}
              onChange={handleInputChange}
              disabled={isSubmiting}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="details" className="text-secondery">
            Detailed Feedback
          </Label>
          <Textarea
            id="details"
            name="details"
            value={formData.details}
            onChange={handleInputChange}
            placeholder="Enter detailed feedback..."
            disabled={isSubmiting}
            className={TEXT_AREA_CLASS}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="contactName" className="text-secondery">
              Contact Name
            </Label>
            <Input
              id="contactName"
              name="name"
              type="text"
              value={formData.contact.name}
              onChange={handleContactChange}
              placeholder="Enter contact name"
              disabled={isSubmiting}
              className={INPUT_CLASS}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="contactEmail" className="text-secondery">
              Contact Email
            </Label>
            <Input
              id="contactEmail"
              name="email"
              type="email"
              value={formData.contact.email}
              onChange={handleContactChange}
              placeholder="Enter contact email"
              disabled={isSubmiting}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="flex justify-between">
          <Button type="button" variant="outlined" onClick={onClose} disabled={isSubmiting}>
            Cancel
          </Button>
          <Button type="submit" variant="PRIMARY" disabled={isSubmiting}>
            {isSubmiting ? 'Submitting...' : 'Log Feedback'}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default FeedbackForm;
