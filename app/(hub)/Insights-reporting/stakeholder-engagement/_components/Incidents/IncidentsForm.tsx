'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/common';
import {
  INPUT_CLASS,
  SELECT_CONTENT_CLASS,
  SELECT_ITEM_CLASS,
  SELECT_TRIGGER_CLASS,
  TEXT_AREA_CLASS,
} from '../../utils/styles';
import { Textarea } from '@/components/ui/textarea';
import { useAlert } from '@/context/alert-context';

interface InteractionFormProps {
  onClose: () => void;
}

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

function IncidentsForm({ onClose }: InteractionFormProps) {
  const { addAlert } = useAlert();
  const [isSubmiting, setIsSubmiting] = React.useState(false);
  const [formData, setFormData] = React.useState({
    title: '',
    type: '',
    priority: '',
    impact: '',
    team: '',
    location: '',
    description: '',
    regulatory: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegulatoryChange = (value: string) => {
    setFormData((prev) => ({ ...prev, regulatory: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmiting(true);

    try {
      const response = await fetch(`${API_URL}/stakeholder-interactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        addAlert({
          type: 'success',
          title: 'Success',
          description: 'Incident added successfully',
        });

        setFormData({
          title: '',
          type: '',
          priority: '',
          impact: '',
          team: '',
          location: '',
          description: '',
          regulatory: '',
        });
        onClose();
      } else {
        let errorMessage = 'Failed to submit incident';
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
    { value: 'ict-it-incident', label: 'ICT/IT Incident' },
    { value: 'site-facility-incident', label: 'Site/Facility Incident' },
    { value: 'safety-incident', label: 'Safety Incident' },
  ];

  const priorityOptions = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'critical', label: 'Critical' },
  ];

  const impactOptions = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'critical', label: 'Critical' },
  ];

  const teamOptions = [
    { value: 'it-security', label: 'IT Security' },
    { value: 'ehs', label: 'Environmental Health & Safety' },
    { value: 'facilities', label: 'Facilities Management' },
    { value: 'risk-management', label: 'Risk Management' },
    { value: 'finance-internal-audit', label: 'Finance & Internal Audit' },
    { value: 'esg-team', label: 'ESG Team' },
    { value: 'legal-compliance', label: 'Legal & Compliance' },
    { value: 'safeguarding', label: 'Safeguarding' },
    { value: 'insurance', label: 'Insurance' },
    { value: 'executive-hs', label: 'Executive Health & Safety' },
    { value: 'customer-success', label: 'Customer Success' },
  ];

  const regulatoryOptions = [
    { value: 'hiqa', label: 'HIQA' },
    { value: 'hsa', label: 'HSA' },
    { value: 'tusla', label: 'Tusla' },
    { value: 'safeguarding', label: 'Safeguarding' },
    { value: 'insurance', label: 'Insurance' },
    { value: 'dora', label: 'DORA' },
  ];

  return (
    <div className="max-h-[70vh] overflow-y-auto p-2">
      <form onSubmit={handleSubmit} className="space-y-5 mt-3">
        <div className="flex flex-col gap-2">
          <Label htmlFor="title" className="text-secondery">
            Title
          </Label>
          <Input
            required
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleInputChange}
            disabled={isSubmiting}
            placeholder="Enter interaction title"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="interactionType" className="text-secondery">
              Type
            </Label>
            <Select
              name="type"
              onValueChange={(value) => handleSelectChange('type', value)}
              disabled={isSubmiting}
              required
            >
              <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                <SelectValue placeholder="Select type" />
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
            <Label htmlFor="priority" className="text-secondery">
              Priority
            </Label>
            <Select
              name="priority"
              onValueChange={(value) => handleSelectChange('priority', value)}
              disabled={isSubmiting}
              required
            >
              <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLASS}>
                {priorityOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value} className={SELECT_ITEM_CLASS}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="impact" className="text-secondery">
              Impact Level
            </Label>
            <Select
              name="impact"
              onValueChange={(value) => handleSelectChange('impact', value)}
              disabled={isSubmiting}
              required
            >
              <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                <SelectValue placeholder="Select impact" />
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLASS}>
                {impactOptions.map((option) => (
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

          <div className="flex flex-col gap-2">
            <Label htmlFor="location" className="text-secondery">
              Location
            </Label>
            <Input
              id="location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="Enter location"
              disabled={isSubmiting}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="description" className="text-secondery">
            Description
          </Label>
          <Textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Enter details..."
            disabled={isSubmiting}
            className={TEXT_AREA_CLASS}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label className="text-secondery">Regulatory</Label>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {regulatoryOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleRegulatoryChange(option.value)}
                className={`border border-subtle rounded-md px-1 py-0.5 text-[12px] cursor-pointer text-center transition-colors ${
                  formData.regulatory === option.value
                    ? 'bg-[#1E7F33]  text-white'
                    : 'bg-[#E9ECEF] hover:bg-[#E9Efee] dark:text-black'
                }`}
                disabled={isSubmiting}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between">
          <Button type="button" variant="outlined" onClick={onClose} disabled={isSubmiting}>
            Cancel
          </Button>
          <Button type="submit" variant="PRIMARY" disabled={isSubmiting}>
            {isSubmiting ? 'Submitting...' : 'Submit'}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default IncidentsForm;
