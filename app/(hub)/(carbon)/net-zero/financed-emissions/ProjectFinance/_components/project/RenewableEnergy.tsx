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

interface RenewableEnergyProps {
  onChange: (data: { [key: string]: string }) => void;
}

const RenewableEnergy: React.FC<RenewableEnergyProps> = ({ onChange }) => {
  const technologyTypes = [
    "solar_pv",
    "wind_onshore",
    "wind_offshore",
    "hydro",
    "geothermal",
    "biomass",
  ];

  const handleChange = (field: string, value: string) => {
    onChange({ [field]: value });
  };

  return (
    <div className="bg-background border border-border-muted p-4 rounded-lg">
      <h2 className="text-xl font-semibold text-text">
        Renewable Energy
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-4">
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
          <Label htmlFor="avgProjectCost">
            Avg Project Cost ($M) <span className="text-danger">*</span>
          </Label>
          <Input
            id="avgProjectCost"
            type="text"
            placeholder="e.g., 100"
            onChange={(e) => handleChange("avgProjectCost", e.target.value)}
            className="border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="subType">
            Technology Type <span className="text-danger">*</span>
          </Label>
          <Select onValueChange={(value) => handleChange("subType", value)}>
            <SelectTrigger
              id="subType"
              className="w-full border-border"
            >
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              {technologyTypes.map((type) => (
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
            placeholder="e.g., 1000.0"
            onChange={(e) => handleChange("totalCapacity", e.target.value)}
            className="border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="capacityFactor">
            Avg Capacity Factor (%) <span className="text-danger">*</span>
          </Label>
          <Input
            id="capacityFactor"
            type="text"
            placeholder="e.g., 25.0"
            onChange={(e) => handleChange("capacityFactor", e.target.value)}
            className="border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="gridEmissionFactor">
            Grid Emission Factor <span className="text-danger">*</span>
          </Label>
          <Input
            id="gridEmissionFactor"
            type="text"
            placeholder="450"
            onChange={(e) => handleChange("gridEmissionFactor", e.target.value)}
            className="border-border"
          />
          <p className="text-xs text-text-muted">g CO₂/kWh</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="projectLifetime">
            Avg Project Lifetime <span className="text-danger">*</span>
          </Label>
          <Input
            id="projectLifetime"
            type="text"
            placeholder="25"
            onChange={(e) => handleChange("projectLifetime", e.target.value)}
            className="border-border"
          />
          <p className="text-xs text-text-muted">years</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between mt-4 divide-y md:divide-y-0 md:divide-x-2 divide-primary py-4 bg-primary/10 rounded-lg">
        <div className="flex-1 px-4 py-2 md:py-0 flex flex-col items-center">
          <h3 className="text-lg font-semibold text-text">
            Construction Emissions
          </h3>
          <p className="text-xl font-bold text-primary">~0 tCO₂e</p>
        </div>
        <div className="flex-1 px-4 py-2 md:py-0 flex flex-col items-center">
          <h3 className="text-lg font-semibold text-text">
            Annual Avoided Emissions
          </h3>
          <p className="text-xl font-bold text-primary">~0 tCO₂e</p>
        </div>
        <div className="flex-1 px-4 py-2 md:py-0 flex flex-col items-center">
          <h3 className="text-lg font-semibold text-text">
            Net Lifetime Impact
          </h3>
          <p className="text-xl font-bold text-primary">~0 tCO₂e</p>
        </div>
      </div>
    </div>
  );
};

export default RenewableEnergy;