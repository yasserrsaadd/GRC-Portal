import { type FC, useState } from 'react';
import { Input } from '@/components/common';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import useToggleStore from '@/store/sharedStore';
import SustinableSupplyChainData from '../../../data/SustinableSupplyChainData.json';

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

const InternalForm: FC<InternalFormProps> = ({ framework ,refetchFn}) => {
  const { addAlert } = useAlert();
  const { toggle } = useToggleStore();

  const navigate = (url: string) => {
    window.location.href = url;
  };
  const [submitLoading, setSubmitLoading] = useState<boolean>(false);
  const [formState, setFormState] = useState<FormState>({
    name: "",
    sector: "",
    size: "",
    location: "",
    relationship: "",
    email: "",
  });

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
      const res = await Requests.SustainableSupplyChain.createInternalAssessment(data);
      console.log("🚀 ~ createAssessment ~ res:", res)

      addAlert({
        title: "Failed to create workpaper.",
        type: "error",
        duration: 4000,
      });

      // setSubmitLoading(true);
      // refetchFn();

      // navigate(`/grc/sustainable-supply-chain/assessment/${response.data.assessment.id}`);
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
          className='border-strong'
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
                SustinableSupplyChainData.sectors.map((sector, idx) => (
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
                SustinableSupplyChainData.companySizes.map((size, idx) => (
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
                SustinableSupplyChainData.relationships.map((relationship, idx) => (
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
          className="mt-6 w-full bg-accent py-2 px-4 rounded transition-colors"
        >
          {submitLoading ? 'Loading ...' : 'Submit'}
        </button>
    </div>
  );
};

export default InternalForm;