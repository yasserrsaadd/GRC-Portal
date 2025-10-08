import axios from "axios";
import React from "react";
import { CiShare2 } from "react-icons/ci";
import { Input } from "@/components/common";
import { NEXT_PUBLIC_API_KEY, NEXT_PUBLIC_API_TOKEN } from "./InternalForm";

interface FormState {
  name: string;
  sector: string;
  size: string;
  location: string;
  relationship: string;
  email: string;
}


interface InternalFormProps {
  framework: string;
  refetchFn: () => void;
}

const SupplierInformationForm : React.FC<InternalFormProps> = ({ framework ,refetchFn}) => {
  // supplier_name - industry - company_size - primary_location - relationship_type
  const [submitLoading, setSubmitLoading] = React.useState(false);
  const [responseLink, setResponseLink] = React.useState('');


  const [formState, setFormState] = React.useState({
    name: "",
    sector: "",
    size: "",
    location: "",
    relationship: "",
    email: ''
  });


  const handleChange = (field: keyof FormState, value: string) => {
    setFormState((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  
  const createAssessment = async () => {

    // Validate required fields
    const requiredFields: (keyof FormState)[] = [
      "name",
      "sector",
      "size",
      "location",
      "relationship"
    ];
    for (const field of requiredFields) {
      if (!formState[field] || formState[field].trim() === "") {
        alert(`Please fill in the ${field === "name" ? "Supplier Name" : field.charAt(0).toUpperCase() + field.slice(1)} field.`);
        return;
      }
    }

    try {
      setSubmitLoading(true);
      // Use axios with url and header
      const response = await axios.post(
        `${NEXT_PUBLIC_API_KEY}/assessments`,
        {
          framework: framework,
          type: "Supplier",
          supplier: {
            ...formState
          }
        },
        {
          headers: { Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}` }
        }
      );
      setResponseLink(response.data.assessment.id)
      refetchFn()
      // Optionally, refresh the data after creation
    } catch (error) {

    } finally {
      setSubmitLoading(false);
    }
  }

  // Function to copy the response link to clipboard
  const handleCopyLink = async () => {
    // const urlWithAssessmentId = import.meta.env.VITE_ENV == 'staging' ?
    // `https://levelup-portal-staging.azurewebsites.net/shared/supplier-asssessment?assessmentId=${responseLink}`
    // :
    // `https://portal.levelupesg.co/shared/supplier-asssessment?assessmentId=${responseLink}`
      try {
        await navigator.clipboard.writeText(`http://localhost:3000/supplier-assessment?assessmentId=${responseLink}`);
      alert("Link copied to clipboard!");
      } catch (err) {
      alert("Failed to copy the link. Please try again.");
      }

  };
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
        <div>
          <label className="block font-medium mb-2" htmlFor="supplier-name">Supplier Name</label>
          <Input
            id="supplier-name"
            type="text"
            name="name"
            required
            autoComplete="organization"
            placeholder="Enter company name"
            value={formState.name}
            onChange={e => handleChange("name", e.target.value)}
            // className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block font-medium mb-2" htmlFor="supplier-email">Email</label>
          <Input
            id="supplier-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Enter email (optional)"
            value={formState.email}
            onChange={e => handleChange("email", e.target.value)}
            // className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block font-medium mb-2" htmlFor="sector-select">Industry Sector</label>
          <select
            id="sector-select"
            name="sector"
            required
            value={formState.sector}
            onChange={e => handleChange("sector", e.target.value)}
            className="w-full border rounded px-3 py-2"
          >
            <option value="" disabled>Select sector</option>
            {[
              "Agriculture",
              "Automotive",
              "Aerospace & Defense",
              "Chemicals",
              "Construction",
              "Consumer Goods",
              "Education",
              "Energy & Utilities",
              "Financial Services",
              "Food & Beverage",
              "Government",
              "Healthcare",
              "Hospitality & Leisure",
              "Industrial Manufacturing",
              "IT & Technology",
              "Logistics & Transportation",
              "Media & Communications",
              "Mining & Metals",
              "Pharmaceuticals",
              "Real Estate",
              "Retail & Wholesale",
              "Other",
            ].map((sector) => (
              <option key={sector} value={sector}>{sector}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-medium mb-2" htmlFor="size-select">Company Size</label>
          <select
            id="size-select"
            name="size"
            required
            value={formState.size}
            onChange={e => handleChange("size", e.target.value)}
            className="w-full border rounded px-3 py-2"
          >
            <option value="" disabled>Select size</option>
            {["Micro", "Small", "Medium", "Large", "Enterprise"].map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-medium mb-2" htmlFor="location-input">Primary Location</label>
          <Input
            id="location-input"
            type="text"
            name="location"
            required
            autoComplete="country"
            placeholder="Country/Region"
            value={formState.location}
            onChange={e => handleChange("location", e.target.value)}
            // className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block font-medium mb-2" htmlFor="relationship-select">Relationship Type</label>
          <select
            id="relationship-select"
            name="relationship"
            required
            value={formState.relationship}
            onChange={e => handleChange("relationship", e.target.value)}
            className="w-full border rounded px-3 py-2"
          >
            <option value="" disabled>Select relationship</option>
            {[
              "Strategic",
              "Preferred",
              "Approved",
              "Potential",
              "High-Risk",
            ].map((relationship) => (
              <option key={relationship} value={relationship}>{relationship}</option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={createAssessment}
        type="button"
        title="share url"
        disabled={submitLoading}
        aria-busy={submitLoading}
        className={`mt-5 w-full border-2 flex items-center justify-center p-3 rounded-lg gap-3 transition ${
          submitLoading
            ? "opacity-70 cursor-not-allowed"
            : ""
        }`}
      >
        {submitLoading ? 'Loading ...' : <CiShare2 />}
        <span>{submitLoading ? "Generating..." : "Generate Share URL"}</span>
      </button>
      <button
        type="button"
        className={`mt-3 w-full border-2 flex items-center justify-center p-3 rounded-lg gap-3 transition ${
          !responseLink
            ? "cursor-not-allowed opacity-60"
            : ""
        }`}
        onClick={handleCopyLink}
        disabled={!responseLink}
        title="Copy share URL"
      >
        <span>Copy Share URL</span>
      </button>
    </div>
  );
};

export default SupplierInformationForm;
