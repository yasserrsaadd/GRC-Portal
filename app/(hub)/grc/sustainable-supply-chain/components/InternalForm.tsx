import { Input } from '@/components/common';
import React from 'react';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { sustainableCompanySizeData, sustainableRelationshipData, sustainableSectorsData } from '../_staticData';
import axios from 'axios';

interface InternalFormProps {
  framework: string;
  refetchFn: () => void;
}

interface FormState {
  name: string;
  sector: string;
  size: string;
  location: string;
  relationship: string;
  email: string;
}

export const NEXT_PUBLIC_API_KEY = process.env.NEXT_PUBLIC_API_KEY;
export const NEXT_PUBLIC_API_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN;


const InternalForm: React.FC<InternalFormProps> = ({ framework ,refetchFn}) => {

  const navigate = (url: string) => {
    window.location.href = url;
  };
  const [submitLoading, setSubmitLoading] = React.useState<boolean>(false);
  const [formState, setFormState] = React.useState<FormState>({
    name: "",
    sector: "",
    size: "",
    location: "",
    relationship: "",
    email: "",
  });
  console.log("🚀 ~ InternalForm ~ formState:", formState)

  const handleChange = (field: keyof FormState, value: string) => {
    setFormState((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const createAssessment = async () => {
    // Basic validation: check required fields
    const requiredFields: (keyof FormState)[] = [
      "name",
      "sector",
      "size",
      "location",
      "relationship",
    ];
    for (const field of requiredFields) {
      if (!formState[field] || formState[field].trim() === "") {
        return;
      }
    }
    const data =         {
      "type": "Internal",
        framework: framework,
        supplier: {
          ...formState,
        },
      }
    try {
      const response = await axios.post(
        `${NEXT_PUBLIC_API_KEY}/assessments`,
        data,
        {
          headers: { Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}` }
        }
      );

      setSubmitLoading(true);
      refetchFn();

      navigate(`/grc/sustainable-supply-chain/assessment/${response.data.assessment.id}`);
    } catch (error) {
      // handle error
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className=''>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
        <Input
          label="Name"
          name="name"
          value={formState.name}
          onChange={(e) => handleChange("name", e.target.value)}
          required
          placeholder="Enter your name"
        />
        <div>
          <label className="block font-medium mb-2" htmlFor="sector-select">Sector</label>
          <Select
        
            value={formState.sector}
            onValueChange={(value) => handleChange("sector", value)}
          >
            <SelectTrigger id="sector-select" className='w-full'>
              <SelectValue placeholder="Sector" />
            </SelectTrigger>
            <SelectContent className='w-full'>
              {
                sustainableSectorsData.map((sector, idx) => (
                  <SelectItem key={idx} value={sector}>{sector}</SelectItem>
                ))
              }
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="block font-medium mb-2" htmlFor="size-select">Company Size</label>
          <Select
            value={formState.size}
            onValueChange={(value) => handleChange("size", value)}
          >
            <SelectTrigger id="size-select" className='w-full'>
              <SelectValue placeholder="Company Size" />
            </SelectTrigger>
            <SelectContent>
              {
                sustainableCompanySizeData.map((size, idx) => (
                  <SelectItem key={idx} value={size}>{size}</SelectItem>
                ))
              }
            </SelectContent>
          </Select>
        </div>

        <Input
          label="Location"
          name="location"
          value={formState.location}
          onChange={(e) => handleChange("location", e.target.value)}
          required
          placeholder="Enter your location"
        />
        <div>
          <label className="block font-medium mb-2" htmlFor="relationship-select">Relationship</label>
          <Select
            value={formState.relationship}
            onValueChange={(value) => handleChange("relationship", value)}
          >
            <SelectTrigger id="relationship-select" className='w-full'>
              <SelectValue placeholder="Relationship" />
            </SelectTrigger>
            <SelectContent>
              {
                sustainableRelationshipData.map((relationship, idx) => (
                  <SelectItem key={idx} value={relationship}>{relationship}</SelectItem>
                ))
              }
            </SelectContent>
          </Select>
        </div>
        <Input
          label="Email"
          name="email"
          type="email"
          value={formState.email}
          onChange={(e) => handleChange("email", e.target.value)}
          placeholder="Enter your email"
        />
      </div>

        <button
        disabled={submitLoading}
        onClick={createAssessment}
          type="submit"
          className="mt-6 w-full bg-primary py-2 px-4 rounded hover:bg-primary-dark transition-colors"
        >
          {submitLoading ? 'Loading ...' : 'Submit'}
        </button>
    </div>
  );
};

export default InternalForm;