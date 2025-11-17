"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";
import AddProjectForm from "./AddProjectForm";
import { MappedProject, Project } from "./project/types";
import ProjectCard from "./ProjectCard";

interface LargeIndividualProps {
  onChange: (projects: MappedProject[]) => void;
}

const LargeIndividual: React.FC<LargeIndividualProps> = ({ onChange }) => {
  const [error, setError] = useState<string>("");

  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      name: "Wind Farm Alpha",
      type: "renewable_energy",
      location: "Ohio, USA",
      projectCost: "250.0",
      bankFinancing: "150.0",
      subtype: "wind_onshore",
      productionCapacity: "200.0",
      annualGeneration: "600.0",
      capacityFactor: "12.0",
      lifetime: "25",
      constructionEmissions: "50000.0",
      operationalEmissions: "7200.0",
      dataQuality: "1",
      region: "north_america",
      phase: "operational",
      isEditing: false,
    },
  ]);

  const [newProject, setNewProject] = useState<Omit<Project, "id" | "isEditing">>({
    name: "",
    type: "",
    location: "",
    projectCost: "",
    bankFinancing: "",
    subtype: "",
    productionCapacity: "",
    annualGeneration: "",
    capacityFactor: "",
    lifetime: "",
    constructionEmissions: "",
    operationalEmissions: "",
    dataQuality: "",
    region: "",
    phase: "",
  });

  const handleNewProjectChange = (field: keyof typeof newProject, value: string) => {
    setNewProject((prev) => ({ ...prev, [field]: value }));
  };

  const addProject = () => {
    if (!newProject.name || !newProject.bankFinancing || !newProject.projectCost) {
      setError("Please fill in at least the project name, bank financing, and total project cost.");
      setTimeout(() => setError(""), 5000);
      return;
    }

    const newId = projects.length > 0 ? Math.max(...projects.map((p) => p.id)) + 1 : 1;
    setProjects([
      ...projects,
      {
        id: newId,
        ...newProject,
        isEditing: false,
      },
    ]);

    setNewProject({
      name: "",
      type: "",
      location: "",
      projectCost: "",
      bankFinancing: "",
      subtype: "",
      productionCapacity: "",
      annualGeneration: "",
      capacityFactor: "",
      lifetime: "",
      constructionEmissions: "",
      operationalEmissions: "",
      dataQuality: "",
      region: "",
      phase: "",
    });
  };

  const removeProject = (id: number) => {
    setProjects(projects.filter((project) => project.id !== id));
  };

  const toggleEdit = (id: number) => {
    setProjects(
      projects.map((project) =>
        project.id === id ? { ...project, isEditing: !project.isEditing } : project
      )
    );
  };

  const handleProjectChange = (id: number, field: keyof Project, value: string | boolean) => {
    setProjects(
      projects.map((project) =>
        project.id === id ? { ...project, [field]: value } : project
      )
    );
  };

  const saveProject = (id: number) => {
    const project = projects.find((p) => p.id === id);
    if (!project || !project.name || !project.bankFinancing || !project.projectCost) {
      setError("Please fill in the project name, bank financing, and total project cost.");
      setTimeout(() => setError(""), 5000);
      return;
    }
    setProjects(
      projects.map((project) =>
        project.id === id ? { ...project, isEditing: false } : project
      )
    );
  };

  useEffect(() => {
    const mappedProjects: MappedProject[] = projects.map((project) => ({
      id: `proj_${String(project.id).padStart(3, "0")}`,
      name: project.name,
      projectType: "renewable_energy",
      subType: project.subtype || "wind_onshore",
      financingProvided: parseFloat(project.bankFinancing) || 0,
      totalProjectCost: parseFloat(project.projectCost) || 0,
      totalCapacity: parseFloat(project.productionCapacity) || 0,
      annualGeneration: parseFloat(project.annualGeneration) || 0,
      capacityFactor: parseFloat(project.capacityFactor) || 0,
      projectLifetime: parseInt(project.lifetime) || 0,
      constructionEmissions: parseFloat(project.constructionEmissions) || 0,
      operationalEmissions: parseFloat(project.operationalEmissions) || 0,
      dataQuality: parseInt(project.dataQuality) || 0,
      region: project.region || "",
      phase: project.phase || "",
    }));

    onChange(mappedProjects);
  }, [projects, onChange]);

  return (
    <div className="flex flex-col gap-4 border border-border-muted p-4 rounded-lg bg-background">
      <div>
        <h2 className="text-2xl font-semibold text-text">
          Individual Large Projects (Optional)
        </h2>
        <p className="text-text-muted">
          Add specific data for major projects where detailed emissions data is available
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onChange={(field, value) => handleProjectChange(project.id, field, value)}
          onEdit={() => toggleEdit(project.id)}
          onSave={() => saveProject(project.id)}
          onRemove={() => removeProject(project.id)}
        />
      ))}

      <AddProjectForm
        newProject={newProject}
        onChange={handleNewProjectChange}
        onAdd={addProject}
      />
    </div>
  );
};

export default LargeIndividual;