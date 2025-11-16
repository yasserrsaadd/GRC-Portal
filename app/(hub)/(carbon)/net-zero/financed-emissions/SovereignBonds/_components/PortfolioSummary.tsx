"use client";

interface Summary {
  total_countries?: number;
  portfolio_value?: number;
  avg_attribution_rate?: number;
  emission_intensity?: number;
}

interface Results {
  summary?: Summary;
}

interface PortfolioSummaryProps {
  results?: Results;
}

const PortfolioSummary: React.FC<PortfolioSummaryProps> = ({ results }) => {
  if (!results) {
    return null;
  }

  return (
    <div className="rounded-[10px] bg-background p-4 border border-border-muted mb-6">
      <div className="flex justify-between divide-x divide-border-muted gap-4 rounded-lg bg-background border border-border-muted">
        <div className="flex-1 p-4 flex flex-col items-center bg-background">
          <h3 className="text-lg font-bold">
            Countries
          </h3>
          <p className="text-primary text-3xl font-bold">
            {results?.summary?.total_countries || 0}
          </p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-lg font-bold">
            Portfolio Value
          </h3>
          <p className="text-primary text-3xl font-bold">
            ${results?.summary?.portfolio_value || 0}M
          </p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-lg font-bold">
            Avg Attribution Rate
          </h3>
          <p className="text-primary text-3xl font-bold">
            {results?.summary?.avg_attribution_rate || 0}
          </p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-lg font-bold">
            Emission Intensity
          </h3>
          <p className="text-primary text-3xl font-bold">
            {results?.summary?.emission_intensity || 0}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PortfolioSummary;