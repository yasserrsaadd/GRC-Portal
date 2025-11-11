'use client';
import type React from 'react';
import { useState } from 'react';
import { IoMdCheckmark } from 'react-icons/io';
import { Button } from '@/components/common';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAlert } from '@/context/alert-context';
import { capabilities, FORM_CARDS_DATA } from '@/data/DueDiligence';
import UploadEvidence from '../../common/UploadEvidence';
import { SELECT_CONTENT_CLASS, SELECT_ITEM_CLASS, SELECT_TRIGGER_CLASS } from '../../DueDiliStyles';

const companies = ['TechCorp Solutions', 'TechFast Solutions'];
const types = ['Comprehensive Value Creation Analysis', 'Comprehensive Value Creation Analysis2'];

interface FormData {
  company: string;
  type: string;
  file?: File;
}

interface NewAnalysisFormProps {
  onClose?: () => void;
}

function NewAnalysisForm({ onClose }: NewAnalysisFormProps) {
  const { addAlert } = useAlert();
  const [formData, setFormData] = useState<FormData>({
    company: '',
    type: '',
    file: undefined,
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleSelectChange = (field: 'company' | 'type', value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileSelect = (file: File) => {
    setFormData((prev) => ({ ...prev, file }));
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.company) {
      newErrors.company = 'This field is required';
    }
    if (!formData.type) {
      newErrors.type = 'This field is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      addAlert({
        type: 'error',
        title: 'Submission Error',
        description: 'Please fill in all required fields.',
      });
      return;
    }

    // Print form data to console
    console.log('Form Data:', formData);

    // Show success alert
    addAlert({
      type: 'success',
      title: 'Success',
      description: 'Analysis started successfully.',
    });

    // Reset form if needed
    setFormData({ company: '', type: '', file: undefined });
    // Close the form/modal
    onClose?.();
  };

  return (
    <div className="max-h-[70vh] overflow-y-auto p-2">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2">
          <Label htmlFor="company" className="text-secondery">
            Company Name
          </Label>
          <Select
            name="company"
            value={formData.company}
            onValueChange={(value) => handleSelectChange('company', value)}
            required
          >
            <SelectTrigger className={SELECT_TRIGGER_CLASS}>
              <SelectValue placeholder="Select company" />
            </SelectTrigger>
            <SelectContent className={SELECT_CONTENT_CLASS}>
              {companies.map((comp) => (
                <SelectItem key={comp} value={comp} className={SELECT_ITEM_CLASS}>
                  {comp}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.company && <p className="text-red-500 text-sm mt-1">{errors.company}</p>}
        </div>

        <div className="flex flex-col gap-2 mt-5">
          <Label htmlFor="type" className="text-secondery">
            Analysis Type
          </Label>
          <Select
            name="type"
            value={formData.type}
            onValueChange={(value) => handleSelectChange('type', value)}
            required
          >
            <SelectTrigger className={SELECT_TRIGGER_CLASS}>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent className={SELECT_CONTENT_CLASS}>
              {types.map((type) => (
                <SelectItem key={type} value={type} className={SELECT_ITEM_CLASS}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.type && <p className="text-red-500 text-sm mt-1">{errors.type}</p>}
        </div>

        <div className="mt-5">
          <h5 className="font-medium text-secondery">Upload Company Reports & Documents</h5>
          <UploadEvidence
            title="Upload annual reports, financial statements, operational data"
            description="AI will analyze these documents to identify value creation opportunities"
            onFileSelect={handleFileSelect}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-5">
          {FORM_CARDS_DATA.map((card) => (
            <div key={card.title}>
              <h5 className="font-semibold text-secondery text-[15px]">{card.title}</h5>
              <div className="mt-3 rounded-md border p-2">
                <ul>
                  {card.data.map((item) => (
                    <li key={item} className=" flex gap-1 items-center text-[11px]">
                      <span className="p-1">
                        <IoMdCheckmark className="text-white bg-primary rounded-full p-0.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <h5 className="font-semibold text-secondery">AI Analysis Capabilities:</h5>
          <ul className="mt-2 bg-primary-muted/20 rounded-md p-2">
            {capabilities.map((item) => (
              <li key={item} className="text-[11px] dark:text-[black] flex gap-1 items-center">
                <span className="p-1">
                  <IoMdCheckmark className="text-white bg-primary rounded-full p-0.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex">
          <Button
            type="submit"
            variant="PRIMARY"
            className="text-[13px] font-medium ml-auto rounded-md"
          >
            Start AI Value Analysis
          </Button>
        </div>
      </form>
    </div>
  );
}

export default NewAnalysisForm;
