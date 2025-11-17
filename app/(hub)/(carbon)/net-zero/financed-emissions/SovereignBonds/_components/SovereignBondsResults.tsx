"use client";

interface Summary {
  total_financed_emissions: number;
  emission_intensity: number;
  portfolio_value: number;
}

interface CountryBreakdown {
  country_code: string;
  country_name: string;
  holdings_value: number;
  financed_emissions: number;
  gdp_intensity: number;
  portfolio_percent: number;
}

interface Results {
  summary: Summary;
  country_breakdown: CountryBreakdown[];
}

interface SovereignBondsResultsProps {
  results: Results;
}

const SovereignBondsResults: React.FC<SovereignBondsResultsProps> = ({
  results,
}) => {
  const { summary, country_breakdown } = results;

  return (
    <div className="flex flex-col gap-4 rounded-[10px] bg-background p-4 border border-border-muted">
      <h2 className="text-2xl text-text font-bold">
        PCAF Sovereign Bonds Results
      </h2>
      <div>
        <div className="flex justify-between divide-x divide-border-muted gap-4 rounded-lg bg-background border border-border-muted">
          <div className="flex-1 p-4 flex flex-col">
            <h3 className="text-text text-lg font-bold">
              Total Financed Emissions
            </h3>
            <div className="flex gap-2">
              <p className="text-primary text-3xl font-bold">
                {summary.total_financed_emissions.toFixed(2)}
              </p>
              <span className="self-end text-text-subtle">MtCO₂e</span>
            </div>
          </div>
          <div className="flex-1 p-4 flex flex-col">
            <h3 className="text-text text-lg font-bold">
              Emission Intensity
            </h3>
            <div className="flex gap-2">
              <p className="text-primary text-3xl font-bold">
                {summary.emission_intensity.toFixed(2)}
              </p>
              <span className="self-end text-text-subtle">tCO₂e/$M</span>
            </div>
          </div>
          <div className="flex-1 p-4 flex flex-col">
            <h3 className="text-text text-lg font-bold">
              Portfolio Value
            </h3>
            <div className="flex gap-2">
              <p className="text-primary text-3xl font-bold">
                {summary.portfolio_value.toFixed(2)}
              </p>
              <span className="self-end text-text-subtle">$M</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 rounded-[10px] bg-background p-4 border border-border-muted">
        <h3 className="text-xl font-bold text-text">
          Country Breakdown
        </h3>
        <div className="rounded-md border border-border-muted overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-bg-4 border-b border-border">
                <th className="text-left p-4 text-text font-bold border-r border-border">
                  Country
                </th>
                <th className="text-left p-4 text-text font-bold border-r border-border">
                  Holdings ($M)
                </th>
                <th className="text-left p-4 text-text font-bold border-r border-border">
                  Financed Emissions (MtCO₂e)
                </th>
                <th className="text-left p-4 text-text font-bold border-r border-border">
                  Intensity (tCO₂e/$M)
                </th>
                <th className="text-left p-4 text-text font-bold">
                  Portfolio %
                </th>
              </tr>
            </thead>
            <tbody>
              {country_breakdown.map((country, index) => (
                <tr
                  key={country.country_code}
                  className={`bg-background ${index !== country_breakdown.length - 1
                      ? "border-b border-border"
                      : ""
                    }`}
                >
                  <td className="p-4 text-text font-bold border-r border-border">
                    {country.country_name}
                  </td>
                  <td className="p-4 text-text font-bold border-r border-border">
                    {country.holdings_value.toFixed(2)}
                  </td>
                  <td className="p-4 text-text font-bold border-r border-border">
                    {(country.financed_emissions / 1000).toFixed(2)}
                  </td>
                  <td className="p-4 text-text font-bold border-r border-border">
                    {country.gdp_intensity.toFixed(2)}
                  </td>
                  <td className="p-4 text-text font-bold">
                    {country.portfolio_percent.toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SovereignBondsResults;