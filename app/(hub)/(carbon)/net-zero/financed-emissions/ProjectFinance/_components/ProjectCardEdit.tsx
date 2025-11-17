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

interface ProjectCardEditProps {
  project: Project;
  onChange: (field: keyof Project, value: string | boolean) => void;
  onSave: () => void;
  onCancel: () => void;
}

const ProjectCardEdit = ({ project, onChange, onSave, onCancel }: ProjectCardEditProps) => {
  return (
    <>
      <div className="space-y-2">
        <Label htmlFor={`name-${project.id}`}>Project Name *</Label>
        <Input
          id={`name-${project.id}`}
          value={project.name}
          onChange={(e) => onChange("name", e.target.value)}
          className="border-border"
        />
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor={`type-${project.id}`}>Project Type</Label>
          <Input
            id={`type-${project.id}`}
            value={project.type}
            onChange={(e) => onChange("type", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`location-${project.id}`}>Location</Label>
          <Input
            id={`location-${project.id}`}
            value={project.location}
            onChange={(e) => onChange("location", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`cost-${project.id}`}>Total Project Cost ($M) *</Label>
          <Input
            id={`cost-${project.id}`}
            value={project.projectCost}
            onChange={(e) => onChange("projectCost", e.target.value)}
            className="border-border"
          />
        </div>
      </div>
      <div className="grid grid-cols-5 gap-4">
        <div className="space-y-2">
          <Label htmlFor={`financing-${project.id}`}>Bank Financing ($M) *</Label>
          <Input
            id={`financing-${project.id}`}
            value={project.bankFinancing}
            onChange={(e) => onChange("bankFinancing", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`capacity-${project.id}`}>Annual Production Capacity (MW)</Label>
          <Input
            id={`capacity-${project.id}`}
            value={project.productionCapacity}
            onChange={(e) => onChange("productionCapacity", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`generation-${project.id}`}>Annual Generation (MWh)</Label>
          <Input
            id={`generation-${project.id}`}
            value={project.annualGeneration}
            onChange={(e) => onChange("annualGeneration", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`factor-${project.id}`}>Capacity Factor (%)</Label>
          <Input
            id={`factor-${project.id}`}
            value={project.capacityFactor}
            onChange={(e) => onChange("capacityFactor", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`lifetime-${project.id}`}>Expected Lifetime (years)</Label>
          <Input
            id={`lifetime-${project.id}`}
            value={project.lifetime}
            onChange={(e) => onChange("lifetime", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`const-emit-${project.id}`}>Construction Emissions (tCO₂e)</Label>
          <Input
            id={`const-emit-${project.id}`}
            value={project.constructionEmissions}
            onChange={(e) => onChange("constructionEmissions", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`op-emit-${project.id}`}>Operational Emissions (tCO₂e/yr)</Label>
          <Input
            id={`op-emit-${project.id}`}
            value={project.operationalEmissions}
            onChange={(e) => onChange("operationalEmissions", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`quality-${project.id}`}>Data Quality (1-5)</Label>
          <Input
            id={`quality-${project.id}`}
            value={project.dataQuality}
            onChange={(e) => onChange("dataQuality", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`region-${project.id}`}>Region</Label>
          <Input
            id={`region-${project.id}`}
            value={project.region}
            onChange={(e) => onChange("region", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`phase-${project.id}`}>Phase</Label>
          <Input
            id={`phase-${project.id}`}
            value={project.phase}
            onChange={(e) => onChange("phase", e.target.value)}
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`subtype-${project.id}`}>Project Sub Type</Label>
          <Select
            value={project.subtype}
            onValueChange={(value) => onChange("subtype", value)}
          >
            <SelectTrigger className="w-full border-border" id={`subtype-${project.id}`}>
              <SelectValue placeholder="Select type" />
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
      <div className="flex justify-start gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={onSave}
          className="bg-primary/10 hover:bg-primary text-primary hover:text-bg-1 border-primary"
        >
          Save Project
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onCancel}
          className="bg-danger/10 hover:bg-danger text-danger hover:text-bg-1 border-danger"
        >
          Cancel
        </Button>
      </div>
    </>
  );
};

export default ProjectCardEdit;