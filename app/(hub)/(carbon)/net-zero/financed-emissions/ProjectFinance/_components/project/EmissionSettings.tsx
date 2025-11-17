"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface EmissionSettingsProps {
  onChange: (data: { [key: string]: string | null }) => void;
}

interface EmissionSettingsData {
  region?: string | null;
  phase?: string | null;
  reportingYear?: string | null;
}

const EmissionSettings: React.FC<EmissionSettingsProps> = ({ onChange }) => {
  const selectOptions = {
    regionsOptions: ["North America", "Europe", "Asia-Pacific", "Other"],
    phaseOptions: ["design", "construction", "operation", "all"],
    reportingYearOptions: ["2025", "2024", "2023", "2022"],
  };

  const handleChange = (field: string, value: string) => {
    onChange({ [field]: value });
  };

  return (
    <div className="bg-background border border-border-muted p-4 rounded-lg">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="space-y-2">
          <Label htmlFor="region">
            Region <span className="text-danger">*</span>
          </Label>
          <Select onValueChange={(value) => handleChange("region", value)}>
            <SelectTrigger
              id="region"
              className="w-full bg-background border-border"
            >
              <SelectValue placeholder="Select a region" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              {selectOptions.regionsOptions.map((option) => (
                <SelectItem
                  key={option}
                  value={option}
                >
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phase">
            Project Phase <span className="text-danger">*</span>
          </Label>
          <Select onValueChange={(value) => handleChange("phase", value)}>
            <SelectTrigger
              id="phase"
              className="w-full bg-background border-border"
            >
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              {selectOptions.phaseOptions.map((option) => (
                <SelectItem
                  key={option}
                  value={option}
                  className="capitalize"
                >
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="reportingYear">
            Reporting Year <span className="text-danger">*</span>
          </Label>
          <Select onValueChange={(value) => handleChange("reportingYear", value)}>
            <SelectTrigger
              id="reportingYear"
              className="w-full bg-background border-border"
            >
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              {selectOptions.reportingYearOptions.map((option) => (
                <SelectItem
                  key={option}
                  value={option}
                >
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default EmissionSettings;