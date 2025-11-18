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
import { Building2, DollarSign, MapPin } from "lucide-react";
import { Project, SUBTYPE_OPTIONS } from "./project/types";

interface ProjectCardViewProps {
  project: Project;
  onEdit: () => void;
  onRemove: () => void;
}

const ProjectCardView = ({ project, onEdit, onRemove }: ProjectCardViewProps) => {
  return (
    <>
      <div>
        <h2 className="text-lg font-semibold text-text">
          {project.name}
        </h2>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1">
            <Building2 className="w-4 h-4 text-text-muted" />
            <span className="text-text-muted text-sm">
              {project.type}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4 text-text-muted" />
            <span className="text-text-muted text-sm">
              {project.location}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="w-4 h-4 text-text-muted" />
            <span className="text-text-muted text-sm">
              {project.projectCost}
            </span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-4">
        <div className="space-y-2">
          <Label>Bank Financing ($M)</Label>
          <Input value={project.bankFinancing} disabled className="border-border" />
        </div>
        <div className="space-y-2">
          <Label>Total Project Cost ($M)</Label>
          <Input value={project.projectCost} disabled className="border-border" />
        </div>
        <div className="space-y-2">
          <Label>Annual Production Capacity (MW)</Label>
          <Input value={project.productionCapacity} disabled className="border-border" />
        </div>
        <div className="space-y-2">
          <Label>Annual Generation (MWh)</Label>
          <Input value={project.annualGeneration} disabled className="border-border" />
        </div>
        <div className="space-y-2">
          <Label>Capacity Factor (%)</Label>
          <Input value={project.capacityFactor} disabled className="border-border" />
        </div>
        <div className="space-y-2">
          <Label>Expected Lifetime (years)</Label>
          <Input value={project.lifetime} disabled className="border-border" />
        </div>
        <div className="space-y-2">
          <Label>Construction Emissions (tCO₂e)</Label>
          <Input value={project.constructionEmissions} disabled className="border-border" />
        </div>
        <div className="space-y-2">
          <Label>Operational Emissions (tCO₂e/yr)</Label>
          <Input value={project.operationalEmissions} disabled className="border-border" />
        </div>
        <div className="space-y-2">
          <Label>Data Quality (1-5)</Label>
          <Input value={project.dataQuality} disabled className="border-border" />
        </div>
        <div className="space-y-2">
          <Label>Region</Label>
          <Input value={project.region} disabled className="border-border" />
        </div>
        <div className="space-y-2">
          <Label>Phase</Label>
          <Input value={project.phase} disabled className="border-border" />
        </div>
        <div className="space-y-2">
          <Label>Project Sub Type</Label>
          <Select value={project.subtype} disabled>
            <SelectTrigger className="w-full border-border">
              <SelectValue />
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
          onClick={onEdit}
          className="bg-primary/10 hover:bg-primary text-primary hover:text-bg-1 border-primary"
        >
          Edit Project
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onRemove}
          className="bg-danger/10 hover:bg-danger text-danger hover:text-bg-1 border-danger"
        >
          Remove Project
        </Button>
      </div>
    </>
  );
};

export default ProjectCardView;