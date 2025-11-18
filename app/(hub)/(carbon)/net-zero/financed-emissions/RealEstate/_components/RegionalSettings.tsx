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

interface RegionalSettingsType {
  primaryMarket: string;
  gridEmissionFactor: string;
  gasEmissionFactor: string;
  includeScope3: string;
}

interface RegionalSettingsProps {
  regionalSettings: RegionalSettingsType;
  setRegionalSettings: React.Dispatch<React.SetStateAction<RegionalSettingsType>>;
}

const RegionalSettings = ({
  regionalSettings,
  setRegionalSettings,
}: RegionalSettingsProps) => {
  const selectOptions = {
    regions: [
      { value: "us", label: "United States" },
      { value: "eu", label: "European Union" },
      { value: "uk", label: "United Kingdom" },
      { value: "ca", label: "Canada" },
      { value: "au", label: "Australia" },
    ],
    scope3Options: [
      { value: "false", label: "No (Building operations only)" },
      { value: "true", label: "Yes (Include embodied carbon)" },
    ],
  };

  const handleInputChange = (field: keyof RegionalSettingsType, value: string | number) => {
    setRegionalSettings((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-background border border-border-muted p-4 rounded-[10px]">
      <h2 className="text-2xl font-bold text-text">
        Regional Settings & Emission Factors
      </h2>
      <div className="grid grid-cols-4 gap-4 mt-4">
        <div className="space-y-2">
          <Label htmlFor="primaryMarket">
            Primary Market Region <span className="text-danger">*</span>
          </Label>
          <Select
            value={regionalSettings.primaryMarket || ""}
            onValueChange={(value) => handleInputChange("primaryMarket", value)}
          >
            <SelectTrigger
              id="primaryMarket"
              className="border-border text-text-muted w-full"
            >
              <SelectValue placeholder="Select a region" />
            </SelectTrigger>
            <SelectContent className="bg-bg-1 border-border">
              {selectOptions.regions.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  className="text-text-muted"
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="gridEmissionFactor">
            Grid Emission Factor (for EVs) <span className="text-danger">*</span>
          </Label>
          <Input
            id="gridEmissionFactor"
            type="number"
            value={regionalSettings.gridEmissionFactor || ""}
            onChange={(e) => handleInputChange("gridEmissionFactor", e.target.value)}
            placeholder="e.g., 450"
            className="border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="gasEmissionFactor">
            Natural Gas Factor <span className="text-danger">*</span>
          </Label>
          <Input
            id="gasEmissionFactor"
            type="number"
            value={regionalSettings.gasEmissionFactor || ""}
            onChange={(e) => handleInputChange("gasEmissionFactor", e.target.value)}
            placeholder="e.g., 185"
            className="border-border"
          />
          <p className="text-xs text-text-subtle">g CO₂/kWh</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="includeScope3">
            Include Scope 3 Emissions? <span className="text-danger">*</span>
          </Label>
          <Select
            value={regionalSettings.includeScope3 || "false"}
            onValueChange={(value) => handleInputChange("includeScope3", value)}
          >
            <SelectTrigger
              id="includeScope3"
              className="border-border text-text-muted w-full"
            >
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent className="bg-bg-1 border-border">
              {selectOptions.scope3Options.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  className="text-text-muted"
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default RegionalSettings;