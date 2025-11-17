"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface InfrastructureProjectsProps {
  onChange: (data: { [key: string]: string }) => void;
}

const InfrastructureProjects: React.FC<InfrastructureProjectsProps> = ({ onChange }) => {
  const infrastructureTypes = ["transport", "water", "telecom", "social"];

  const handleChange = (field: string, value: string) => {
    onChange({ [field]: value });
  };

  return (
    <div className="bg-background border border-border-muted p-4 rounded-lg">
      <h2 className="text-2xl text-text font-semibold pb-4">
        Infrastructure Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label htmlFor="infraType">
            Infrastructure Type <span className="text-danger">*</span>
          </Label>
          <Select onValueChange={(value) => handleChange("infraType", value)}>
            <SelectTrigger
              id="infraType"
              className="w-full border-border"
            >
              <SelectValue placeholder="Select Type" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              {infrastructureTypes.map((type) => (
                <SelectItem
                  key={type}
                  value={type}
                  className="capitalize"
                >
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="projectCount">
            Number of Projects <span className="text-danger">*</span>
          </Label>
          <Input
            id="projectCount"
            type="text"
            placeholder="e.g., 10"
            onChange={(e) => handleChange("projectCount", e.target.value)}
            className="border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="totalFinancing">
            Total Financing ($M) <span className="text-danger">*</span>
          </Label>
          <Input
            id="totalFinancing"
            type="text"
            placeholder="e.g., 500"
            onChange={(e) => handleChange("totalFinancing", e.target.value)}
            className="border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="dataQuality">
            Data Quality <span className="text-danger">*</span>
          </Label>
          <Input
            id="dataQuality"
            type="text"
            placeholder="e.g., 5"
            onChange={(e) => handleChange("dataQuality", e.target.value)}
            className="border-border"
          />
        </div>
      </div>
    </div>
  );
};

export default InfrastructureProjects;