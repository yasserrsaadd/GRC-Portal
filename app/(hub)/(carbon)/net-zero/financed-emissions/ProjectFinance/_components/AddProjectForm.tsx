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
import { Project, SUBTYPE_OPTIONS } from "./project/types";

interface AddProjectFormProps {
  newProject: Omit<Project, "id" | "isEditing">;
  onChange: (field: keyof Omit<Project, "id" | "isEditing">, value: string) => void;
  onAdd: () => void;
}

const AddProjectForm = ({ newProject, onChange, onAdd }: AddProjectFormProps) => {
  return (
    <div className="flex flex-col gap-4 border border-border-muted p-4 rounded-lg bg-background">
      <h2 className="text-lg font-semibold text-text">
        Add New Project
      </h2>
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="new-name">Project Name *</Label>
          <Input
            id="new-name"
            placeholder="Enter project name"
            value={newProject.name}
            onChange={(e) => onChange("name", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-type">Project Type</Label>
          <Input
            id="new-type"
            placeholder="e.g., renewable_energy"
            value={newProject.type}
            onChange={(e) => onChange("type", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-location">Location</Label>
          <Input
            id="new-location"
            placeholder="e.g., Ohio, USA"
            value={newProject.location}
            onChange={(e) => onChange("location", e.target.value)}
            className="border-border"
          />
        </div>
      </div>
      <div className="grid grid-cols-5 gap-4">
        <div className="space-y-2">
          <Label htmlFor="new-financing">Bank Financing ($M) *</Label>
          <Input
            id="new-financing"
            placeholder="e.g., 150.0"
            value={newProject.bankFinancing}
            onChange={(e) => onChange("bankFinancing", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-cost">Total Project Cost ($M) *</Label>
          <Input
            id="new-cost"
            placeholder="e.g., 250.0"
            value={newProject.projectCost}
            onChange={(e) => onChange("projectCost", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-capacity">Annual Production Capacity (MW)</Label>
          <Input
            id="new-capacity"
            placeholder="e.g., 200.0"
            value={newProject.productionCapacity}
            onChange={(e) => onChange("productionCapacity", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-generation">Annual Generation (MWh)</Label>
          <Input
            id="new-generation"
            placeholder="e.g., 600.0"
            value={newProject.annualGeneration}
            onChange={(e) => onChange("annualGeneration", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-factor">Capacity Factor (%)</Label>
          <Input
            id="new-factor"
            placeholder="e.g., 12.0"
            value={newProject.capacityFactor}
            onChange={(e) => onChange("capacityFactor", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-lifetime">Expected Lifetime (years)</Label>
          <Input
            id="new-lifetime"
            placeholder="e.g., 25"
            value={newProject.lifetime}
            onChange={(e) => onChange("lifetime", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-const-emit">Construction Emissions (tCO₂e)</Label>
          <Input
            id="new-const-emit"
            placeholder="e.g., 50000.0"
            value={newProject.constructionEmissions}
            onChange={(e) => onChange("constructionEmissions", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-op-emit">Operational Emissions (tCO₂e/yr)</Label>
          <Input
            id="new-op-emit"
            placeholder="e.g., 7200.0"
            value={newProject.operationalEmissions}
            onChange={(e) => onChange("operationalEmissions", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-quality">Data Quality (1-5)</Label>
          <Input
            id="new-quality"
            placeholder="e.g., 1"
            value={newProject.dataQuality}
            onChange={(e) => onChange("dataQuality", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-region">Region</Label>
          <Input
            id="new-region"
            placeholder="e.g., north_america"
            value={newProject.region}
            onChange={(e) => onChange("region", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-phase">Phase</Label>
          <Input
            id="new-phase"
            placeholder="e.g., operational"
            value={newProject.phase}
            onChange={(e) => onChange("phase", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="new-subtype">Project Sub Type</Label>
          <Select
            value={newProject.subtype}
            onValueChange={(value) => onChange("subtype", value)}
          >
            <SelectTrigger className="w-full border-border" id="new-subtype">
              <SelectValue placeholder="Select type (optional)" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              {SUBTYPE_OPTIONS.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex justify-start">
        <Button
          variant="outline"
          size="sm"
          onClick={onAdd}
          className="bg-primary/10 hover:bg-primary text-primary hover:text-bg-1 border-primary"
        >
          + Add Large Project
        </Button>
      </div>
    </div>
  );
};

export default AddProjectForm;