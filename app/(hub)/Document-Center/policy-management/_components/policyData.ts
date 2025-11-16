import Requests from "@/lib/api";

export const fetchOrganizationUsers = async () => {
  try {
    const response = await Requests.Auth.getAllCompanyUsers();
    return response.map((user: { id: number; name: string }) => ({
      value: user.id.toString(),
      label: user.name,
        }));
  } catch (error) {
    console.error("Error fetching organization users:", error);
    return [];
  }
};

const policyCategories = [
  { value: "IT_SECURITY", label: "IT Security" },
  { value: "HR", label: "HR" },
  { value: "Finance", label: "Finance" },
  { value: "Legal", label: "Legal" },
  { value: "Operations", label: "Operations" },
  { value: "Compliance", label: "Compliance" },
  { value: "Risk Management", label: "Risk Management" },
  { value: "Procurement", label: "Procurement" },
  { value: "Facilities", label: "Facilities" },
  { value: "Marketing", label: "Marketing" },
  { value: "Sales", label: "Sales" },
  { value: "Data Privacy", label: "Data Privacy" },
  { value: "General", label: "General" },
];

const policyCompliance = [
  { value: "GDPR Compliant", label: "GDPR Compliant" },
  { value: "ISO 27001", label: "ISO 27001" },
  { value: "ISO 45001", label: "ISO 45001" },
  { value: "HIPAA", label: "HIPAA" },
  { value: "SOC 2", label: "SOC 2" },
  { value: "PCI DSS", label: "PCI DSS" },
  { value: "NIST", label: "NIST" },
  { value: "CCPA", label: "CCPA" },
  { value: "NONE", label: "None" },
];

const policyConfidentiality = [
  { value: "Public", label: "Public" },
  { value: "Private", label: "Private" },
  { value: "Confidential", label: "Confidential" },
];

const policyDepartments = [
  { value: "HR", label: "HR" },
  { value: "IT", label: "IT" },
  { value: "Finance", label: "Finance" },
  { value: "Legal", label: "Legal" },
  { value: "Operations", label: "Operations" },
  { value: "Sales", label: "Sales" },
  { value: "Marketing", label: "Marketing" },
  { value: "Compliance", label: "Compliance" },
  { value: "Customer Service", label: "Customer Service" },
  { value: "Administration", label: "Administration" },
  { value: "Executive", label: "Executive" },
];

const policyPriorities = [
  { value: "High", label: "High" },
  { value: "Medium", label: "Medium" },
  { value: "Low", label: "Low" },
];

const policyTypes = [
  { value: "Policy Document", label: "Policy Document" },
  { value: "Procedure Document", label: "Procedure Document" },
  { value: "Guidelines", label: "Guidelines" },
  {
    value: "Standard Operating Procedure",
    label: "Standard Operating Procedure",
  },
  { value: "Manual", label: "Manual" },
  { value: "Checklist", label: "Checklist" },
];

export const createPolicyDropdownData = async () => {
  const organizationUsers = await fetchOrganizationUsers();

  return {
    viewers: organizationUsers,
    reviewers: organizationUsers,
    authors: organizationUsers,
    types: policyTypes,
    categories: policyCategories,
    departments: policyDepartments,
    compliance: policyCompliance,
    confidentiality: policyConfidentiality,
    priority: policyPriorities,
  };
};

export const policyDropdownData = {
  types: policyTypes,
  categories: policyCategories,
  departments: policyDepartments,
  compliance: policyCompliance,
  confidentiality: policyConfidentiality,
  priority: policyPriorities,
};

export const getDropdownData = (type: keyof typeof policyDropdownData): Array<{ value: string; label: string }> => {
  return policyDropdownData[type] || [];
};

export const acceptedFileTypes = {
  "application/pdf": [".pdf"],
  "application/msword": [".doc"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    ".docx",
  ],
  "application/vnd.ms-excel": [".xls"],
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
    ".xlsx",
  ],
  "image/*": [".png", ".jpg", ".jpeg", ".gif", ".bmp"],
  "text/plain": [".txt"],
  "application/vnd.ms-powerpoint": [".ppt"],
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": [
    ".pptx",
  ],
};
