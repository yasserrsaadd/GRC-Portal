"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Types
interface PropertyGroupType {
  id: number;
  name: string;
  vehicleType: string ;
  totalOutstanding: string;
  avgPropertyValue: string;
  avgPropertySize: string;
  property: string;
  avgBuildingAge: string;
  heatingType: string;
  dataSource: string;
}

interface PropertyGroupProps {
  group: PropertyGroupType;
  onRemove: (id: number) => void;
  onChange: (id: number, field: keyof PropertyGroupType, value: string | number) => void;
}

interface CommercialPropertiesProps {
  commercialGroups: PropertyGroupType[];
  setCommercialGroups: (groups: PropertyGroupType[]) => void;
}

const PropertyGroup = ({ group, onRemove, onChange }: PropertyGroupProps) => {
  const selectOptions = {
    property: [
      { value: "office_a", label: "Class A Office" },
      { value: "office_b", label: "Class B Office" },
      { value: "office_c", label: "Class C Office" },
      { value: "retail", label: "Retail" },
      { value: "warehouse", label: "Warehouse/Logistics" },
      { value: "hotel", label: "Hotel/Hospitality" },
      { value: "healthcare", label: "Healthcare" },
      { value: "mixed_use", label: "Mixed-Use" },
    ],
    dataSources: [
      { value: "actual", label: "Actual Consumption (Score 1)" },
      { value: "benchmarking", label: "Energy Star/Benchmarking (Score 2)" },
      { value: "estimated", label: "Modeled Estimated (Score 3)" },
      { value: "regional", label: "CBECS/Regional Data (Score 4)" },
      { value: "average", label: "Property Type Averages (Score 5)" },
    ],
  };

  return (
    <div className="border border-[#E8E7EA] dark:border-[#333333] p-4 rounded-[11px]">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg text-[#272727] dark:text-white font-semibold">
          {group.name}
        </h3>
        <Button
          onClick={() => onRemove(group.id)}
          variant="destructive"
          className="bg-[#FFE9E9] text-[#EA0B0B] hover:bg-[#EA0B0B] hover:text-white px-3 py-1 rounded-md"
        >
          Remove
        </Button>
      </div>
      <div className="grid grid-cols-5 gap-4 mb-3">
        <div className="space-y-2">
          <Label htmlFor={`vehicleType-${group.id}`}>
            Number of Properties <span className="text-red-500">*</span>
          </Label>
          <Input
            id={`vehicleType-${group.id}`}
            type="number"
            value={group.vehicleType || ""}
            onChange={(e) => onChange(group.id, "vehicleType", e.target.value)}
            placeholder="e.g., 50"
            className="dark:bg-[#2d2d2d] dark:text-white border-[#E5E7EB]"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`totalOutstanding-${group.id}`}>
            Total Outstanding ($M) <span className="text-red-500">*</span>
          </Label>
          <Input
            id={`totalOutstanding-${group.id}`}
            type="number"
            value={group.totalOutstanding || ""}
            onChange={(e) => onChange(group.id, "totalOutstanding", e.target.value)}
            placeholder="e.g., 500"
            className="dark:bg-[#2d2d2d] dark:text-white border-[#E5E7EB]"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`avgPropertyValue-${group.id}`}>
            Avg Property Value ($) <span className="text-red-500">*</span>
          </Label>
          <Input
            id={`avgPropertyValue-${group.id}`}
            type="number"
            value={group.avgPropertyValue || ""}
            onChange={(e) => onChange(group.id, "avgPropertyValue", e.target.value)}
            placeholder="e.g., 25000000"
            className="dark:bg-[#2d2d2d] dark:text-white border-[#E5E7EB]"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`avgPropertySize-${group.id}`}>
            Total Floor Area (m²) <span className="text-red-500">*</span>
          </Label>
          <Input
            id={`avgPropertySize-${group.id}`}
            type="number"
            value={group.avgPropertySize || ""}
            onChange={(e) => onChange(group.id, "avgPropertySize", e.target.value)}
            placeholder="e.g., 250000"
            className="dark:bg-[#2d2d2d] dark:text-white border-[#E5E7EB]"
          />
          <p className="text-xs text-[#999999]">For EVIC calculation</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor={`property-${group.id}`}>
            Property Sub-type <span className="text-red-500">*</span>
          </Label>
          <Select
            value={group.property || ""}
            onValueChange={(value) => onChange(group.id, "property", value)}
          >
            <SelectTrigger
              id={`property-${group.id}`}
              className="dark:bg-[#2d2d2d] border-[#E5E7EB] dark:text-white w-full"
            >
              <SelectValue placeholder="Select sub-type" />
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-[#2d2d2d] border-[#E5E7EB]">
              {selectOptions.property.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  className="dark:text-white"
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor={`avgBuildingAge-${group.id}`}>
            LEED/Green Certified (%) <span className="text-red-500">*</span>
          </Label>
          <Input
            id={`avgBuildingAge-${group.id}`}
            type="number"
            value={group.avgBuildingAge || ""}
            onChange={(e) => onChange(group.id, "avgBuildingAge", e.target.value)}
            placeholder="e.g., 40"
            className="dark:bg-[#2d2d2d] dark:text-white border-[#E5E7EB]"
          />
          <p className="text-xs text-[#999999]">
            % of properties with green certification
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor={`heatingType-${group.id}`}>
            Avg Energy Intensity <span className="text-red-500">*</span>
          </Label>
          <Input
            id={`heatingType-${group.id}`}
            type="number"
            value={group.heatingType || ""}
            onChange={(e) => onChange(group.id, "heatingType", e.target.value)}
            placeholder="e.g., 150"
            className="dark:bg-[#2d2d2d] dark:text-white border-[#E5E7EB]"
          />
          <p className="text-xs text-[#999999]">kWh/m²/year (if known)</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor={`dataSource-${group.id}`}>
            Data Source <span className="text-red-500">*</span>
          </Label>
          <Select
            value={group.dataSource || ""}
            onValueChange={(value) => onChange(group.id, "dataSource", value)}
          >
            <SelectTrigger
              id={`dataSource-${group.id}`}
              className="dark:bg-[#2d2d2d] border-[#E5E7EB] dark:text-white w-full"
            >
              <SelectValue placeholder="Select source" />
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-[#2d2d2d] border-[#E5E7EB]">
              {selectOptions.dataSources.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  className="dark:text-white"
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

const CommercialProperties = ({
  commercialGroups,
  setCommercialGroups,
}: CommercialPropertiesProps) => {
  const addGroup = () => {
    const newGroup: PropertyGroupType = {
      id: commercialGroups.length + 1,
      name: `Office Building ${commercialGroups.length + 1}`,
      vehicleType: "",
      totalOutstanding: "",
      avgPropertyValue: "",
      avgPropertySize: "",
      property: "",
      avgBuildingAge: "",
      heatingType: "",
      dataSource: "",
    };
    setCommercialGroups([...commercialGroups, newGroup]);
  };

  const removeGroup = (id: number) => {
    setCommercialGroups(commercialGroups.filter((group) => group.id !== id));
  };

  const handleInputChange = (
    id: number,
    field: keyof PropertyGroupType,
    value: string | number
  ) => {
    setCommercialGroups(
      commercialGroups.map((group) =>
        group.id === id ? { ...group, [field]: value } : group
      )
    );
  };

  return (
    <div className="bg-white dark:bg-[#1E1E1E] p-4 rounded-[10px] border border-[#E8E7EA] dark:border-[#333333]">
      <h2 className="text-2xl text-[#272727] dark:text-white font-bold">
        Commercial Real Estate
      </h2>
      <div className="flex flex-col mt-4 gap-4">
        {commercialGroups.map((group) => (
          <PropertyGroup
            key={group.id}
            group={group}
            onRemove={removeGroup}
            onChange={handleInputChange}
          />
        ))}
      </div>
      <Button
        onClick={addGroup}
        variant="secondary"
        className="mt-4 bg-[#07838F1A] hover:bg-[#07838F] text-[#07838F] hover:text-white px-4 py-2 rounded"
      >
        + Add Commercial Category
      </Button>
    </div>
  );
};

export default CommercialProperties;