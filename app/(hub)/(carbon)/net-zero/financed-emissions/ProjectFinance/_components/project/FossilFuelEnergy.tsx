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

interface FossilFuelEnergyProps {
  onChange: (data: { [key: string]: string }) => void;
}

const FossilFuelEnergy: React.FC<FossilFuelEnergyProps> = ({ onChange }) => {
  const fuelTypes = ["natural_gas", "coal", "oil", "gas_ccs"];

  const handleChange = (field: string, value: string) => {
    onChange({ [field]: value });
  };

  return (
    <div className="bg-background border border-border-muted p-4 rounded-lg mt-4">
      <h2 className="text-xl font-semibold text-text">
        Fossil Fuel Energy
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-4">
        <div className="space-y-2">
          <Label htmlFor="projectCount">
            Number of Projects <span className="text-danger">*</span>
          </Label>
          <Input
            id="projectCount"
            type="text"
            placeholder="e.g., 5"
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
            placeholder="e.g., 200"
            onChange={(e) => handleChange("totalFinancing", e.target.value)}
            className="border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="avgProjectCost">
            Avg Project Cost ($M) <span className="text-danger">*</span>
          </Label>
          <Input
            id="avgProjectCost"
            type="text"
            placeholder="e.g., 40"
            onChange={(e) => handleChange("avgProjectCost", e.target.value)}
            className="border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="subType">
            Fuel Type <span className="text-danger">*</span>
          </Label>
          <Select onValueChange={(value) => handleChange("subType", value)}>
            <SelectTrigger
              id="subType"
              className="w-full border-border"
            >
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              {fuelTypes.map((type) => (
                <SelectItem
                  key={type}
                  value={type}
                  className="capitalize"
                >
                  {type.replace(/_/g, " ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="totalCapacity">
            Total Capacity (MW) <span className="text-danger">*</span>
          </Label>
          <Input
            id="totalCapacity"
            type="text"
            placeholder="e.g., 500"
            onChange={(e) => handleChange("totalCapacity", e.target.value)}
            className="border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="emissionFactor">
            Emission Factor <span className="text-danger">*</span>
          </Label>
          <Input
            id="emissionFactor"
            type="text"
            placeholder="450"
            onChange={(e) => handleChange("emissionFactor", e.target.value)}
            className="border-border"
          />
          <p className="text-xs text-text-muted">g CO₂/kWh</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="annualGeneration">
            Generation <span className="text-danger">*</span>
          </Label>
          <Input
            id="annualGeneration"
            type="text"
            placeholder="e.g., 3000"
            onChange={(e) => handleChange("annualGeneration", e.target.value)}
            className="border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="projectLifetime">
            Avg Project Lifetime <span className="text-danger">*</span>
          </Label>
          <Input
            id="projectLifetime"
            type="text"
            placeholder="20"
            onChange={(e) => handleChange("projectLifetime", e.target.value)}
            className="border-border"
          />
          <p className="text-xs text-text-muted">years</p>
        </div>
      </div>
    </div>
  );
};

export default FossilFuelEnergy;