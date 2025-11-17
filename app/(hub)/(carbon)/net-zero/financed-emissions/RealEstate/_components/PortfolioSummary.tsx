"use client";

interface PortfolioSummaryData {
  total_properties: number;
  total_loan_amount_million: number;
  average_loan_to_value_ratio: number;
  weighted_data_quality_score: number | string;
}

interface RealEstateData {
  portfolio_summary: PortfolioSummaryData;
}

interface PortfolioSummaryProps {
  realEstateData?: RealEstateData;
}

const PortfolioSummary = ({ realEstateData }: PortfolioSummaryProps) => {
  return (
    <div className="rounded-[10px] bg-background p-4 border-border-muted border mb-6">
      <div className="flex flex-col md:flex-row justify-between divide-y md:divide-y-0 md:divide-x-2 divide-solid divide-border-muted gap-4 rounded-lg bg-background border-border-muted border">
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-text text-lg font-bold">
            Total Properties
          </h3>
          <p className="text-primary text-3xl font-bold">
            {realEstateData?.portfolio_summary.total_properties || 0}
          </p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-text text-lg font-bold">
            Outstanding Loans
          </h3>
          <p className="text-primary text-3xl font-bold">
            ${realEstateData?.portfolio_summary.total_loan_amount_million || 0}B
          </p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-text text-lg font-bold">
            Avg LTV Ratio
          </h3>
          <p className="text-primary text-3xl font-bold">
            {realEstateData?.portfolio_summary.average_loan_to_value_ratio || 0}
          </p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-text text-lg font-bold">
            Weighted Data Quality
          </h3>
          <p className="text-primary text-3xl font-bold">
            {realEstateData?.portfolio_summary.weighted_data_quality_score || "-"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PortfolioSummary;