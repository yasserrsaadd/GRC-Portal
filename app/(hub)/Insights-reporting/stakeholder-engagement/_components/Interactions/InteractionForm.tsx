'use client';

import * as React from 'react';
import { Button } from '@/components/common';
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
import { useAlert } from '@/context/alert-context';
import {
  INPUT_CLASS,
  SELECT_CONTENT_CLASS,
  SELECT_ITEM_ALL_CLASS,
  SELECT_ITEM_CLASS,
  SELECT_TRIGGER_CLASS,
  TEXT_AREA_CLASS,
} from '../../utils/styles';

interface InteractionFormProps {
  onClose: () => void;
}

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

function InteractionForm({ onClose }: InteractionFormProps) {
  const { addAlert } = useAlert();
  const [isSubmiting, setIsSubmiting] = React.useState(false);

  const [formData, setFormData] = React.useState({
    type: '',
    title: '',
    impact: '',
    relationship: '',
    priority: '',
    category: '',
    team: '',
    regulatory: '',
    location: '',
    description: '',
    reporter: {
      name: '',
      email: '',
      phone: '',
    },
    involvedPersons: [] as { name: string; email: string; role: string; phone: string }[],
    anonymous: true,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleReporterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      reporter: {
        ...prev.reporter,
        [name]: value,
      },
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // add involvedPersons
  const handleAddPerson = () => {
    setFormData((prev) => ({
      ...prev,
      involvedPersons: [...prev.involvedPersons, { name: '', email: '', role: '', phone: '' }],
    }));
  };

  // involvedPersons
  const handlePersonChange = (index: number, field: string, value: string) => {
    setFormData((prev) => {
      const updatedPersons = [...prev.involvedPersons];
      updatedPersons[index] = { ...updatedPersons[index], [field]: value };
      return { ...prev, involvedPersons: updatedPersons };
    });
  };

  // delete involvedPersons
  const handleRemovePerson = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      involvedPersons: prev.involvedPersons.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmiting(true);

    const invalidPerson = formData.involvedPersons.find((person, index) => {
      if (person.role || person.phone) {
        return !person.name || !person.email;
      }
      return false;
    });

    if (invalidPerson) {
      addAlert({
        type: 'error',
        title: 'Validation Error',
        description:
          'Please provide both name and email for all involved persons who have a role or phone number.',
      });
      setIsSubmiting(false);
      return;
    }

    if ((formData.reporter.email || formData.reporter.phone) && !formData.reporter.name) {
      addAlert({
        type: 'error',
        title: 'Validation Error',
        description: 'Please provide your name.',
      });
      setIsSubmiting(false);
      return;
    }

    const updatedFormData = {
      ...formData,
      reporter:
        formData.reporter.name || formData.reporter.email || formData.reporter.phone
          ? formData.reporter
          : null,
      anonymous: !(formData.reporter.name || formData.reporter.email || formData.reporter.phone),
    };

    console.log('Form Data:', updatedFormData);

    try {
      const response = await fetch(`${API_URL}/stakeholder-interactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
        body: JSON.stringify(updatedFormData),
      });

      if (response.ok) {
        addAlert({
          type: 'success',
          title: 'Success',
          description: 'Interaction added successfully',
        });

        setFormData({
          type: '',
          title: '',
          impact: '',
          relationship: '',
          priority: '',
          category: '',
          team: '',
          regulatory: '',
          location: '',
          description: '',
          reporter: {
            name: '',
            email: '',
            phone: '',
          },
          involvedPersons: [],
          anonymous: true,
        });
        onClose();
      } else {
        let errorMessage = 'Failed to submit interaction';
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
    { value: 'environmental', label: 'Environmental Concern' },
    { value: 'social', label: 'Social Responsibility' },
    { value: 'governance', label: 'Governance & Compliance' },
    { value: 'general-inquiry-feedback', label: 'General Inquiry & Feedback' },
    { value: 'ict-it-incident', label: 'ICT/IT Incident' },
    { value: 'site-facility-incident', label: 'Site/Facility Incident' },
    { value: 'safety-incident', label: 'Safety Incident' },
  ];

  const categoryOptions = [
    { value: 'general-inquiry', label: 'General Inquiry' },
    { value: 'complaint-concern', label: 'Complaint or Concern' },
    { value: 'suggestion-idea', label: 'Suggestion or Idea' },
    { value: 'praise-positive', label: 'Praise & Positive Feedback' },
    { value: 'esg-environmental-impact', label: 'ESG Environmental Impact' },
    { value: 'esg-social-responsibility', label: 'ESG Social Responsibility' },
    { value: 'esg-governance-ethics', label: 'ESG Governance & Ethics' },
    { value: 'supply-chain-vendor-risk', label: 'Supply Chain/Vendor Risk' },
    { value: 'whistleblowing-fraud', label: 'Whistleblowing Fraud' },
    { value: 'whistleblowing-corruption', label: 'Whistleblowing Corruption' },
    { value: 'whistleblowing-ethics-breach', label: 'Whistleblowing Ethics Breach' },
    {
      value: 'whistleblowing-esg-misrepresentation',
      label: 'Whistleblowing ESG Misrepresentation',
    },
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

  const relationshipOptions = [
    { value: 'shareholders', label: 'Shareholders' },
    { value: 'investors', label: 'Investors' },
    { value: 'employees', label: 'Employees' },
    { value: 'customers', label: 'Customers' },
    { value: 'suppliers', label: 'Suppliers' },
    { value: 'communities', label: 'Communities' },
    { value: 'government', label: 'Government' },
    { value: 'other', label: 'Other' },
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
    { value: 'hiqa', label: 'HIQA', className: SELECT_ITEM_CLASS },
    { value: 'hsa', label: 'HSA' },
    { value: 'tusla', label: 'Tusla' },
    { value: 'safeguarding', label: 'Safeguarding' },
    { value: 'insurance', label: 'Insurance' },
    { value: 'dora', label: 'DORA' },
  ];

  return (
    <div className="max-h-[70vh] overflow-y-auto p-2">
      <form onSubmit={handleSubmit} className="space-y-5">
        <>
          <div className="flex flex-col flex-1 gap-2">
            <Label htmlFor="title" className="text-secondery">
              Interaction Title
            </Label>
            <Input
              required
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter interaction title"
              disabled={isSubmiting}
              className={INPUT_CLASS}
            />
          </div>
        </>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="interactionType" className="text-secondery">
              Interaction Type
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

        <div className="flex flex-col gap-2">
          <Label htmlFor="description" className="text-secondery">
            Interaction Description
          </Label>
          <Textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Enter detais..."
            disabled={isSubmiting}
            className={TEXT_AREA_CLASS}
            required
          />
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
            <Label htmlFor="relationship" className="text-secondery">
              Relationship
            </Label>
            <Select
              name="relationship"
              onValueChange={(value) => handleSelectChange('relationship', value)}
              disabled={isSubmiting}
              required
            >
              <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                <SelectValue placeholder="Select relationship" />
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLASS}>
                {relationshipOptions.map((option) => (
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
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    className={SELECT_ITEM_ALL_CLASS}
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="regulatory" className="text-secondery">
              Regulatory
            </Label>
            <Select
              name="regulatory"
              onValueChange={(value) => handleSelectChange('regulatory', value)}
              disabled={isSubmiting}
              required
            >
              <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                <SelectValue placeholder="Select regulatory" />
              </SelectTrigger>
              <SelectContent className={SELECT_CONTENT_CLASS}>
                {regulatoryOptions.map((option) => (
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col flex-1 gap-2">
            <Label htmlFor="name" className="text-secondery">
              Name
            </Label>
            <Input
              id="name"
              name="name"
              type="text"
              value={formData.reporter.name}
              onChange={handleReporterChange}
              placeholder="Enter your name"
              disabled={isSubmiting}
              className={INPUT_CLASS}
            />
          </div>

          <div className="flex flex-col flex-1 gap-2">
            <Label htmlFor="email" className="text-secondery">
              Email Address
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.reporter.email}
              onChange={handleReporterChange}
              placeholder="Enter email address"
              disabled={isSubmiting}
              className={INPUT_CLASS}
            />
          </div>

          <div className="flex flex-col flex-1 gap-2">
            <Label htmlFor="phone" className="text-secondery">
              Phone Number
            </Label>
            <Input
              id="phone"
              name="phone"
              type="number"
              value={formData.reporter.phone}
              onChange={handleReporterChange}
              placeholder="Enter your phone"
              disabled={isSubmiting}
              className={INPUT_CLASS}
            />
          </div>
        </div>

        {/* Involved Persons*/}
        <div className="flex flex-col gap-2 border-t border-subtle pt-4">
          <Label className="text-secondery">Involved Persons</Label>
          <Button
            type="button"
            variant="outlined"
            onClick={handleAddPerson}
            disabled={isSubmiting}
            className="w-fit px-3 py-1 font-semibold"
          >
            + Add Person
          </Button>
          {formData.involvedPersons.map((person, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor={`person-name-${index}`} className="text-secondery">
                  Name
                </Label>
                <Input
                  id={`person-name-${index}`}
                  type="text"
                  value={person.name}
                  onChange={(e) => handlePersonChange(index, 'name', e.target.value)}
                  placeholder="Enter name"
                  disabled={isSubmiting}
                  className={INPUT_CLASS}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor={`person-email-${index}`} className="text-secondery">
                  Email
                </Label>
                <Input
                  id={`person-email-${index}`}
                  type="email"
                  value={person.email}
                  onChange={(e) => handlePersonChange(index, 'email', e.target.value)}
                  placeholder="Enter email"
                  disabled={isSubmiting}
                  className={INPUT_CLASS}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor={`person-role-${index}`} className="text-secondery">
                  Role
                </Label>
                <Input
                  id={`person-role-${index}`}
                  type="text"
                  value={person.role}
                  onChange={(e) => handlePersonChange(index, 'role', e.target.value)}
                  placeholder="Enter role"
                  disabled={isSubmiting}
                  className={INPUT_CLASS}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor={`person-phone-${index}`} className="text-secondery">
                  Phone
                </Label>
                <Input
                  id={`person-phone-${index}`}
                  type="number"
                  value={person.phone}
                  onChange={(e) => handlePersonChange(index, 'phone', e.target.value)}
                  placeholder="Enter phone"
                  disabled={isSubmiting}
                  className={INPUT_CLASS}
                />
                <Button
                  type="button"
                  onClick={() => handleRemovePerson(index)}
                  disabled={isSubmiting}
                  className="mt-2 px-3 py-1"
                >
                  Remove
                </Button>
              </div>
            </div>
          ))}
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

export default InteractionForm;
