"use client";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import Requests from "@/lib/api/index";
import React, { useState } from "react";
import LargeIndividual from "./_components/LargeIndividual";
import ProjectFinanceResults from "./_components/ProjectFinanceResults";
import ProjectPortfolio from "./_components/ProjectPortfolio";

interface PortfolioData {
  settings: {
    region: string;
    phase: string;
    reportingYear: number | null;
  };
  renewableEnergy: {
    projectCount: number | null;
    totalFinancing: number | null;
    avgProjectCost: number | null;
    subType: string;
    totalCapacity: number | null;
    capacityFactor: number | null;
    gridEmissionFactor: number | null;
    projectLifetime: number | null;
  };
  fossilFuelEnergy: {
    projectCount: number | null;
    totalFinancing: number | null;
    avgProjectCost: number | null;
    subType: string;
    totalCapacity: number | null;
    emissionFactor: number | null;
    annualGeneration: number | null;
    projectLifetime: number | null;
  };
  infrastructure: {
    infraType: string;
    projectCount: number | null;
    totalFinancing: number | null;
    dataQuality: number | null;
  };
  industrial: {
    projectCount: number | null;
    totalFinancing: number | null;
    industryType: string;
    dataQuality: number | null;
  };
}

interface LargeProject {
  id: string;
  name: string;
  projectType: string;
  subType: string;
  financingProvided: number;
  totalProjectCost: number;
  totalCapacity?: number;
  annualGeneration?: number;
  capacityFactor?: number;
  projectLifetime?: number;
  constructionEmissions?: number;
  operationalEmissions?: number;
  dataQuality?: number;
  region?: string;
  phase?: string;
}

const ProjectFinanceView: React.FC = () => {
  const [projectData, setProjectData] = useState<any>(null);
  const [error, setError] = useState<string>("");

  const [portfolioData, setPortfolioData] = useState<PortfolioData>({
    settings: {
      region: "",
      phase: "",
      reportingYear: null,
    },
    renewableEnergy: {
      projectCount: null,
      totalFinancing: null,
      avgProjectCost: null,
      subType: "",
      totalCapacity: null,
      capacityFactor: null,
      gridEmissionFactor: null,
      projectLifetime: null,
    },
    fossilFuelEnergy: {
      projectCount: null,
      totalFinancing: null,
      avgProjectCost: null,
      subType: "",
      totalCapacity: null,
      emissionFactor: null,
      annualGeneration: null,
      projectLifetime: null,
    },
    infrastructure: {
      infraType: "",
      projectCount: null,
      totalFinancing: null,
      dataQuality: null,
    },
    industrial: {
      projectCount: null,
      totalFinancing: null,
      industryType: "",
      dataQuality: null,
    },
  });

  const [largeProjects, setLargeProjects] = useState<LargeProject[]>([
    {
      id: "proj_001",
      name: "Wind Farm Alpha",
      projectType: "renewable_energy",
      subType: "wind_onshore",
      financingProvided: 150.0,
      totalProjectCost: 250.0,
      totalCapacity: 200.0,
      annualGeneration: 600.0,
      capacityFactor: 12.0,
      projectLifetime: 25,
      constructionEmissions: 50000.0,
      operationalEmissions: 7200.0,
      dataQuality: 1,
      region: "north_america",
      phase: "operational",
    },
  ]);

  const handleSectionChange = (section: string, data: Partial<PortfolioData[keyof PortfolioData]>) => {
    setPortfolioData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section as keyof PortfolioData],
        ...data,
      },
    }));
  };

  const validateData = (): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];

    if (!portfolioData.settings.region) {
      errors.push("Region is required");
    }
    if (!portfolioData.settings.phase) {
      errors.push("Project Phase is required");
    }
    if (!portfolioData.settings.reportingYear) {
      errors.push("Reporting Year is required");
    }

    const hasRenewableData = portfolioData.renewableEnergy.projectCount !== null &&
      portfolioData.renewableEnergy.totalFinancing !== null;
    const hasFossilData = portfolioData.fossilFuelEnergy.projectCount !== null &&
      portfolioData.fossilFuelEnergy.totalFinancing !== null;
    const hasInfraData = portfolioData.infrastructure.projectCount !== null &&
      portfolioData.infrastructure.totalFinancing !== null;
    const hasIndustrialData = portfolioData.industrial.projectCount !== null &&
      portfolioData.industrial.totalFinancing !== null;

    const hasAnyProjectData = hasRenewableData || hasFossilData || hasInfraData || hasIndustrialData || largeProjects.length > 0;

    if (!hasAnyProjectData) {
      errors.push("Please fill in at least one project category (Renewable Energy, Fossil Fuel Energy, Infrastructure, or Industrial) or add individual large projects");
    }

    if (portfolioData.renewableEnergy.projectCount !== null || portfolioData.renewableEnergy.totalFinancing !== null) {
      if (!portfolioData.renewableEnergy.projectCount) {
        errors.push("Number of Projects is required in Renewable Energy");
      }
      if (!portfolioData.renewableEnergy.totalFinancing) {
        errors.push("Total Financing is required in Renewable Energy");
      }
      if (!portfolioData.renewableEnergy.avgProjectCost) {
        errors.push("Average Project Cost is required in Renewable Energy");
      }
      if (!portfolioData.renewableEnergy.subType) {
        errors.push("Technology Type is required in Renewable Energy");
      }
      if (!portfolioData.renewableEnergy.totalCapacity) {
        errors.push("Total Capacity is required in Renewable Energy");
      }
      if (!portfolioData.renewableEnergy.capacityFactor) {
        errors.push("Capacity Factor is required in Renewable Energy");
      }
      if (!portfolioData.renewableEnergy.gridEmissionFactor) {
        errors.push("Grid Emission Factor is required in Renewable Energy");
      }
      if (!portfolioData.renewableEnergy.projectLifetime) {
        errors.push("Project Lifetime is required in Renewable Energy");
      }
    }

    if (portfolioData.fossilFuelEnergy.projectCount !== null || portfolioData.fossilFuelEnergy.totalFinancing !== null) {
      if (!portfolioData.fossilFuelEnergy.projectCount) {
        errors.push("Number of Projects is required in Fossil Fuel Energy");
      }
      if (!portfolioData.fossilFuelEnergy.totalFinancing) {
        errors.push("Total Financing is required in Fossil Fuel Energy");
      }
      if (!portfolioData.fossilFuelEnergy.avgProjectCost) {
        errors.push("Average Project Cost is required in Fossil Fuel Energy");
      }
      if (!portfolioData.fossilFuelEnergy.subType) {
        errors.push("Fuel Type is required in Fossil Fuel Energy");
      }
      if (!portfolioData.fossilFuelEnergy.totalCapacity) {
        errors.push("Total Capacity is required in Fossil Fuel Energy");
      }
      if (!portfolioData.fossilFuelEnergy.emissionFactor) {
        errors.push("Emission Factor is required in Fossil Fuel Energy");
      }
      if (!portfolioData.fossilFuelEnergy.annualGeneration) {
        errors.push("Generation is required in Fossil Fuel Energy");
      }
      if (!portfolioData.fossilFuelEnergy.projectLifetime) {
        errors.push("Project Lifetime is required in Fossil Fuel Energy");
      }
    }

    if (portfolioData.infrastructure.projectCount !== null || portfolioData.infrastructure.totalFinancing !== null) {
      if (!portfolioData.infrastructure.infraType) {
        errors.push("Infrastructure Type is required");
      }
      if (!portfolioData.infrastructure.projectCount) {
        errors.push("Number of Projects is required");
      }
      if (!portfolioData.infrastructure.totalFinancing) {
        errors.push("Total Financing is required");
      }
      if (!portfolioData.infrastructure.dataQuality) {
        errors.push("Data Quality is required");
      }
    }

    if (portfolioData.industrial.projectCount !== null || portfolioData.industrial.totalFinancing !== null) {
      if (!portfolioData.industrial.industryType) {
        errors.push("Industry Type is required");
      }
      if (!portfolioData.industrial.projectCount) {
        errors.push("Number of Projects is required");
      }
      if (!portfolioData.industrial.totalFinancing) {
        errors.push("Total Financing is required");
      }
      if (!portfolioData.industrial.dataQuality) {
        errors.push("Data Quality is required");
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  };

  const handleCalculate = async () => {
    setError("");

    const validation = validateData();
    if (!validation.isValid) {
      setError(validation.errors.join(". "));
      setTimeout(() => setError(""), 8000);
      return;
    }

    const toNumber = (v: any): number | null => {
      if (v === null || v === undefined || v === "") return null;
      if (typeof v === "number") return Number.isNaN(v) ? null : v;
      const n = Number(v);
      return Number.isNaN(n) ? null : n;
    };

    const sanitizeSection = (section: any, keys: string[]) => {
      if (!section) return section;
      const copy: any = { ...section };
      keys.forEach((k) => {
        if (Object.prototype.hasOwnProperty.call(copy, k)) {
          copy[k] = toNumber(copy[k]);
        }
      });
      return copy;
    };

    const requestData = {
      portfolioFilters: {
        ...portfolioData.settings,
        reportingYear: toNumber(portfolioData.settings.reportingYear),
      },
      projectCategories: {
        renewableEnergy: sanitizeSection(portfolioData.renewableEnergy, [
          "projectCount",
          "totalFinancing",
          "avgProjectCost",
          "totalCapacity",
          "capacityFactor",
          "gridEmissionFactor",
          "projectLifetime",
        ]),
        fossilFuelEnergy: sanitizeSection(portfolioData.fossilFuelEnergy, [
          "projectCount",
          "totalFinancing",
          "avgProjectCost",
          "totalCapacity",
          "emissionFactor",
          "annualGeneration",
          "projectLifetime",
        ]),
        infrastructure: sanitizeSection(portfolioData.infrastructure, [
          "projectCount",
          "totalFinancing",
          "dataQuality",
        ]),
        industrial: sanitizeSection(portfolioData.industrial, [
          "projectCount",
          "totalFinancing",
          "dataQuality",
        ]),
      },
      largeProjects: largeProjects.map((p) => ({
        ...p,
        financingProvided: toNumber((p as any).financingProvided),
        totalProjectCost: toNumber((p as any).totalProjectCost),
        totalCapacity: toNumber((p as any).totalCapacity),
        annualGeneration: toNumber((p as any).annualGeneration),
        capacityFactor: toNumber((p as any).capacityFactor),
        projectLifetime: toNumber((p as any).projectLifetime),
        constructionEmissions: toNumber((p as any).constructionEmissions),
        operationalEmissions: toNumber((p as any).operationalEmissions),
        dataQuality: toNumber((p as any).dataQuality),
      })),
    };

    try {
      const response = await Requests.PCAF.projectFinance(requestData);
      if (response.success === false) {
        setError("Failed to calculate emissions. Please try again.");
        return;
      } else {
        setProjectData(response.data);
      }
      
    } catch (error) {
      console.error("Error calculating project data:", error);
      setError("Failed to calculate emissions. Please try again.");
      setTimeout(() => setError(""), 5000);
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-4">
        <ProjectPortfolio onSectionChange={handleSectionChange} />
        <LargeIndividual onChange={setLargeProjects} />
        
        {error && (
          <Alert variant="destructive" className="bg-danger text-bg-1">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error:</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <Button
          onClick={handleCalculate}
          className="bg-primary hover:bg-primary-hover text-bg-1"
        >
          Calculate Portfolio Emissions
        </Button>
        
        {projectData && <ProjectFinanceResults projectData={projectData} />}
      </div>
    </div>
  );
};

export default ProjectFinanceView;