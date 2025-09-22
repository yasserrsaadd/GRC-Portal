import React from 'react';

interface InternalFormProps {
  framework: string;
}

interface FormState {
  name: string;
  sector: string;
  size: string;
  location: string;
  relationship: string;
  email: string;
}

const InternalForm: React.FC<InternalFormProps> = ({ framework }) => {
  const [submitLoading, setSubmitLoading] = React.useState<boolean>(false);
  const [formState, setFormState] = React.useState<FormState>({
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
    try {
      setSubmitLoading(true);

      // navigate(`/Grc/sustainable-supply-chain/assessment/${response.data.assessment.id}`);
    } catch (error) {
      // handle error
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div>InternalForm</div>
  );
};

export default InternalForm;