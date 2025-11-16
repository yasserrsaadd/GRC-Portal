import React from "react";
import EmissionSettings from "./project/EmissionSettings";
import EnergyGeneration from "./project/EnergyGeneration";
import IndustrialProjects from "./project/IndustrialProjects";
import InfrastructureProjects from "./project/InfrastructureProjects";

interface ProjectPortfolioProps {
  onSectionChange: (section: string, data?: any) => void;
}

const ProjectPortfolio: React.FC<ProjectPortfolioProps> = ({ onSectionChange }) => {
  return (
    <div className="flex flex-col gap-4 border border-border-muted p-4 rounded-lg bg-background">
      <h2 className="text-2xl font-semibold">Project Portfolio by Category</h2>
      <EmissionSettings onChange={(data) => onSectionChange("settings", data)} />
      <EnergyGeneration onSectionChange={onSectionChange} />
      <InfrastructureProjects onChange={(data) => onSectionChange("infrastructure", data)} />
      <IndustrialProjects onChange={(data) => onSectionChange("industrial", data)} />
    </div>
  );
};

export default ProjectPortfolio;
