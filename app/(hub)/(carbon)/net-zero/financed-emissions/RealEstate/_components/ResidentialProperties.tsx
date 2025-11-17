import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface PropertyGroupProps {
  group: {
    id: number;
    name: string;
    vehicleType: string;
    totalOutstanding: string;
    avgPropertyValue: string;
    avgPropertySize: string;
    primaryRegion: string;
    avgBuildingAge: string;
    heatingType: string;
    dataSource: string;
    energyRatingA: string;
    energyRatingB: string;
    energyRatingC: string;
    energyRatingD: string;
    energyRatingE: string;
    energyRatingF: string;
    energyRatingG: string;
  };
  onRemove: (id: number) => void;
  onChange: (id: number, field: string, value: string) => void;
}

const PropertyGroup: React.FC<PropertyGroupProps> = ({ group, onRemove, onChange }) => {
  const selectOptions = {
    regions: [
      { value: "northeast", label: "Northeast US" },
      { value: "southeast", label: "Southeast US" },
      { value: "midwest", label: "Midwest US" },
      { value: "west", label: "West US" },
      { value: "europe", label: "Europe" },
      { value: "asia_pacific", label: "Asia Pacific" },
    ],
    buildingAges: [
      { value: "new", label: "< 5 Years" },
      { value: "modern", label: "5-15 Years" },
      { value: "standard", label: "15-30 Years" },
      { value: "old", label: "30-50 Years" },
      { value: "historic", label: "> 50 Years" },
    ],
    heatingTypes: [
      { value: "natural_gas", label: "Natural Gas" },
      { value: "electricity", label: "Electricity" },
      { value: "oil", label: "Oil" },
      { value: "heat_pump", label: "Heat Pump" },
      { value: "district", label: "District Heating" },
    ],
    dataSources: [
      { value: "actual", label: "Actual Energy Bills (Score 1)" },
      { value: "epc", label: "EPC Rating (Score 2)" },
      { value: "estimated", label: "Building Characteristics (Score 3-4)" },
      { value: "average", label: "Regional Averages (Score 5)" },
    ],
  };

  const energyRatings = [
    { label: "A", color: "#04AF2A" },
    { label: "B", color: "#0AD738" },
    { label: "C", color: "#14EB44" },
    { label: "D", color: "#FBB90D" },
    { label: "E", color: "#FF9500" },
    { label: "F", color: "#FF3B30" },
    { label: "G", color: "#D71616" },
  ];

  return (
    <div className="bg-background border border-border-muted p-4 rounded-[11px]">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg text-text-muted font-semibold">
          {group.name}
        </h3>
        <Button
          onClick={() => onRemove(group.id)}
          className="bg-danger text-bg-1 hover:bg-danger-hover px-3 py-1 rounded-md"
        >
          Remove
        </Button>
      </div>
      <div className="grid grid-cols-5 gap-4 mb-3">
        <div>
          <Label htmlFor={`vehicleType-${group.id}`} className="text-sm font-medium">
            Number of Properties <span className="text-danger">*</span>
          </Label>
          <Input
            id={`vehicleType-${group.id}`}
            type="number"
            value={group.vehicleType || ""}
            onChange={(e) => onChange(group.id, "vehicleType", e.target.value)}
            placeholder="e.g., 5000"
            className="border-border"
          />
        </div>
        <div>
          <Label htmlFor={`totalOutstanding-${group.id}`} className="text-sm font-medium">
            Total Outstanding ($M) <span className="text-danger">*</span>
          </Label>
          <Input
            id={`totalOutstanding-${group.id}`}
            type="number"
            value={group.totalOutstanding || ""}
            onChange={(e) => onChange(group.id, "totalOutstanding", e.target.value)}
            placeholder="e.g., 1250.5"
            className="border-border"
          />
        </div>
        <div>
          <Label htmlFor={`avgPropertyValue-${group.id}`} className="text-sm font-medium">
            Avg Property Value ($) <span className="text-danger">*</span>
          </Label>
          <Input
            id={`avgPropertyValue-${group.id}`}
            type="number"
            value={group.avgPropertyValue || ""}
            onChange={(e) => onChange(group.id, "avgPropertyValue", e.target.value)}
            placeholder="e.g., 350000"
            className="border-border"
          />
        </div>
        <div>
          <Label htmlFor={`avgPropertySize-${group.id}`} className="text-sm font-medium">
            Avg Property Size (m²) <span className="text-danger">*</span>
          </Label>
          <Input
            id={`avgPropertySize-${group.id}`}
            type="number"
            value={group.avgPropertySize || ""}
            onChange={(e) => onChange(group.id, "avgPropertySize", e.target.value)}
            placeholder="e.g., 150"
            className="border-border"
          />
          <p className="text-sm text-text-subtle">For EVIC calculation</p>
        </div>
        <div>
          <Label htmlFor={`primaryRegion-${group.id}`} className="text-sm font-medium">
            Primary Region <span className="text-danger">*</span>
          </Label>
          <Select
            value={group.primaryRegion || ""}
            onValueChange={(value) => onChange(group.id, "primaryRegion", value)}
          >
            <SelectTrigger
              id={`primaryRegion-${group.id}`}
              className="border-border text-text-muted w-full"
            >
              <SelectValue placeholder="Select Region" />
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
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor={`avgBuildingAge-${group.id}`} className="text-sm font-medium">
            Avg Building Age <span className="text-danger">*</span>
          </Label>
          <Select
            value={group.avgBuildingAge || ""}
            onValueChange={(value) => onChange(group.id, "avgBuildingAge", value)}
          >
            <SelectTrigger
              id={`avgBuildingAge-${group.id}`}
              className="border-border text-text-muted w-full"
            >
              <SelectValue placeholder="Select age range" />
            </SelectTrigger>
            <SelectContent className="bg-bg-1 border-border">
              {selectOptions.buildingAges.map((option) => (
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
        <div>
          <Label htmlFor={`heatingType-${group.id}`} className="text-sm font-medium">
            Heating Type <span className="text-danger">*</span>
          </Label>
          <Select
            value={group.heatingType || ""}
            onValueChange={(value) => onChange(group.id, "heatingType", value)}
          >
            <SelectTrigger
              id={`heatingType-${group.id}`}
              className="border-border text-text-muted w-full"
            >
              <SelectValue placeholder="Select heating type" />
            </SelectTrigger>
            <SelectContent className="bg-bg-1 border-border">
              {selectOptions.heatingTypes.map((option) => (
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
        <div>
          <Label htmlFor={`dataSource-${group.id}`} className="text-sm font-medium">
            Data Source <span className="text-danger">*</span>
          </Label>
          <Select
            value={group.dataSource || ""}
            onValueChange={(value) => onChange(group.id, "dataSource", value)}
          >
            <SelectTrigger
              id={`dataSource-${group.id}`}
              className="border-border text-text-muted w-full"
            >
              <SelectValue placeholder="Select source" />
            </SelectTrigger>
            <SelectContent className="bg-bg-1 border-border">
              {selectOptions.dataSources.map((option) => (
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
      <div className="flex flex-col gap-2 mt-4">
        <h3 className="text-xl text-text-subtle">
          Energy Performance Distribution (if known)
        </h3>
        <div className="flex gap-4">
          {energyRatings.map(({ label, color }) => (
            <div
              key={label}
              className="p-3 rounded-md"
              style={{ backgroundColor: color }}
            >
              <Label className="text-bg-1">{label}</Label>
              <Input
                type="number"
                placeholder="%"
                value={group[`energyRating${label}` as keyof typeof group] || ""}
                onChange={(e) =>
                  onChange(group.id, `energyRating${label}`, e.target.value)
                }
                className="bg-background border-border"
              />
            </div>
          ))}
        </div>
        <p className="text-sm text-text-subtle">
          Leave blank if unknown - will use regional averages
        </p>
      </div>
    </div>
  );
};

interface ResidentialGroup {
  id: number;
  name: string;
  vehicleType: string;
  totalOutstanding: string;
  avgPropertyValue: string;
  avgPropertySize: string;
  primaryRegion: string;
  avgBuildingAge: string;
  heatingType: string;
  dataSource: string;
  energyRatingA: string;
  energyRatingB: string;
  energyRatingC: string;
  energyRatingD: string;
  energyRatingE: string;
  energyRatingF: string;
  energyRatingG: string;
}

interface ResidentialPropertiesProps {
  residentialGroups: ResidentialGroup[];
  setResidentialGroups: React.Dispatch<React.SetStateAction<ResidentialGroup[]>>;
}

const ResidentialProperties: React.FC<ResidentialPropertiesProps> = ({
  residentialGroups,
  setResidentialGroups,
}) => {
  const addGroup = () => {
    const newGroup: ResidentialGroup = {
      id: residentialGroups.length + 1,
      name: `Single Family Home ${residentialGroups.length + 1}`,
      vehicleType: "",
      totalOutstanding: "",
      avgPropertyValue: "",
      avgPropertySize: "",
      primaryRegion: "",
      avgBuildingAge: "",
      heatingType: "",
      dataSource: "",
      energyRatingA: "",
      energyRatingB: "",
      energyRatingC: "",
      energyRatingD: "",
      energyRatingE: "",
      energyRatingF: "",
      energyRatingG: "",
    };
    setResidentialGroups([...residentialGroups, newGroup]);
  };

  const removeGroup = (id: number) => {
    setResidentialGroups(residentialGroups.filter((group) => group.id !== id));
  };

  const handleInputChange = (id: number, field: string, value: string) => {
    setResidentialGroups(
      residentialGroups.map((group) =>
        group.id === id ? { ...group, [field]: value } : group
      )
    );
  };

  return (
    <div className="bg-background p-4 rounded-[10px] border border-border-muted">
      <h2 className="text-2xl text-text font-bold">
        Residential Properties (Mortgages)
      </h2>
      <div className="flex flex-col mt-4 gap-4">
        {residentialGroups.map((group) => (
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
        className="mt-4 bg-primary/10 hover:bg-primary/20 text-primary px-4 py-2 rounded"
      >
        + Add Residential Category
      </Button>
    </div>
  );
};

export default ResidentialProperties;
