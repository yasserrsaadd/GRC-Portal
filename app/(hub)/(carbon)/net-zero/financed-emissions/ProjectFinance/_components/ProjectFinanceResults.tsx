"use client";

interface BreakdownByCategory {
  [key: string]: {
    annual: number;
    lifetime: number;
  };
}

interface BreakdownByProject {
  project_id: string;
  project_name: string;
  financing_share: number;
  attributed_annual: number;
  attributed_lifetime: number;
}

interface PortfolioMetrics {
  emission_intensity: number;
  portfolio_value: number;
}

interface ProjectData {
  annual_emissions: number;
  lifetime_emissions: number;
  breakdown_by_category: BreakdownByCategory;
  breakdown_by_project: BreakdownByProject[];
  portfolio_metrics: PortfolioMetrics;
}

interface ProjectFinanceResultsProps {
  projectData: ProjectData | null | undefined;
}

const ProjectFinanceResults: React.FC<ProjectFinanceResultsProps> = ({ projectData }) => {
  const isValidData =
    projectData &&
    typeof projectData.annual_emissions === "number" &&
    typeof projectData.lifetime_emissions === "number" &&
    projectData.portfolio_metrics &&
    typeof projectData.portfolio_metrics.emission_intensity === "number" &&
    typeof projectData.portfolio_metrics.portfolio_value === "number" &&
    projectData.breakdown_by_category &&
    typeof projectData.breakdown_by_category === "object";

  if (!isValidData) {
    return (
      <div className="p-6 text-center text-danger font-bold bg-danger/10 border border-danger rounded-lg">
        Invalid or missing project data. Please verify the API response.
      </div>
    );
  }

  const {
    annual_emissions,
    lifetime_emissions,
    breakdown_by_category,
    breakdown_by_project,
    portfolio_metrics,
  } = projectData;

  const categoryMap: Record<string, string> = {
    renewableEnergy: "Renewable Energy",
    fossilFuelEnergy: "Fossil Fuel Energy",
    infrastructure: "Infrastructure",
    industrial: "Industrial",
  };

  const getCategoryLabel = (category: string): string => {
    return categoryMap[category] || category;
  };

  const numberFormatter = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="flex flex-col gap-4 rounded-[10px] bg-primary/10 p-4 border border-border-muted">
      <h2 className="text-2xl text-text font-bold">
        Project Finance Emissions Results
      </h2>

      {/* Summary Section */}
      <div className="flex justify-between divide-x divide-border gap-4 rounded-lg bg-bg-2 border border-border-muted">
        <div className="flex-1 p-4 flex flex-col">
          <h3 className="text-text text-lg font-bold">
            Total Annual Emissions
          </h3>
          <div className="flex gap-2">
            <p className="text-primary text-3xl font-bold">
              {numberFormatter.format(annual_emissions)}
            </p>
            <span className="self-end text-text-muted">tCO₂e</span>
          </div>
        </div>

        <div className="flex-1 p-4 flex flex-col">
          <h3 className="text-text text-lg font-bold">
            Total Lifetime Emissions
          </h3>
          <div className="flex gap-2">
            <p className="text-primary text-3xl font-bold">
              {numberFormatter.format(lifetime_emissions)}
            </p>
            <span className="self-end text-text-muted">tCO₂e</span>
          </div>
        </div>

        <div className="flex-1 p-4 flex flex-col">
          <h3 className="text-text text-lg font-bold">
            Emission Intensity
          </h3>
          <div className="flex gap-2">
            <p className="text-primary text-3xl font-bold">
              {numberFormatter.format(portfolio_metrics.emission_intensity)}
            </p>
            <span className="self-end text-text-muted">tCO₂e/$M</span>
          </div>
        </div>

        <div className="flex-1 p-4 flex flex-col">
          <h3 className="text-text text-lg font-bold">Portfolio Value</h3>
          <div className="flex gap-2">
            <p className="text-primary text-3xl font-bold">
              {numberFormatter.format(portfolio_metrics.portfolio_value)}
            </p>
            <span className="self-end text-text-muted">$M</span>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="flex flex-col gap-4 rounded-[10px] bg-bg-2 p-4 border border-border-muted">
        <h3 className="text-xl font-bold text-text">Category Breakdown</h3>
        <div className="rounded-md border border-border overflow-hidden">
          <table className="w-full border-border-muted">
            <thead>
              <tr className="bg-bg-4 border-b border-border">
                <th className="text-left p-4 text-text font-bold border-r border-border">
                  Category
                </th>
                <th className="text-left p-4 text-text font-bold border-r border-border">
                  Annual Emissions (tCO₂e)
                </th>
                <th className="text-left p-4 text-text font-bold">
                  Lifetime Emissions (tCO₂e)
                </th>
              </tr>
            </thead>
            <tbody>
              {Object.keys(breakdown_by_category).map((category, index) => (
                <tr
                  key={category}
                  className={`bg-bg-2 hover:bg-bg-3 ${
                    index !== Object.keys(breakdown_by_category).length - 1
                      ? "border-b border-border"
                      : ""
                  }`}
                >
                  <td className="p-4 text-text font-bold border-r border-border">
                    {getCategoryLabel(category)}
                  </td>
                  <td className="p-4 text-text font-bold border-r border-border">
                    {numberFormatter.format(
                      breakdown_by_category[category].annual
                    )}
                  </td>
                  <td className="p-4 text-text font-bold">
                    {numberFormatter.format(
                      breakdown_by_category[category].lifetime
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Large Projects Breakdown */}
      {breakdown_by_project?.length > 0 && (
        <div className="flex flex-col gap-4 rounded-[10px] bg-bg-2 p-4 border border-border-muted">
          <h3 className="text-xl font-bold text-text">
            Large Projects Breakdown
          </h3>
          <div className="rounded-md border border-border overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-bg-4 border-b border-border">
                  <th className="text-left p-4 text-text font-bold border-r border-border">
                    Project Name
                  </th>
                  <th className="text-left p-4 text-text font-bold border-r border-border">
                    Financing Share (%)
                  </th>
                  <th className="text-left p-4 text-text font-bold border-r border-border">
                    Attributed Annual Emissions (tCO₂e)
                  </th>
                  <th className="text-left p-4 text-text font-bold">
                    Attributed Lifetime Emissions (tCO₂e)
                  </th>
                </tr>
              </thead>
              <tbody>
                {breakdown_by_project.map((project, index) => (
                  <tr
                    key={project.project_id}
                    className={`bg-bg-1 hover:bg-bg-3 ${
                      index !== breakdown_by_project.length - 1
                        ? "border-b border-border"
                        : ""
                    }`}
                  >
                    <td className="p-4 text-text font-bold border-r border-border">
                      {project.project_name}
                    </td>
                    <td className="p-4 text-text font-bold border-r border-border">
                      {(project.financing_share * 100).toFixed(1)}%
                    </td>
                    <td className="p-4 text-text font-bold border-r border-border">
                      {numberFormatter.format(project.attributed_annual)}
                    </td>
                    <td className="p-4 text-text font-bold">
                      {numberFormatter.format(project.attributed_lifetime)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectFinanceResults;
