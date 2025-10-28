"use client";

// Types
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
    <div className="rounded-[10px] bg-white dark:bg-[#1E1E1E] p-4 border-[#E8E7EA] dark:border-[#333333] border">
      <div className="flex justify-between divide-x-2 divide-solid dark:divide-[#333333] gap-4 rounded-lg bg-white dark:bg-[#252525] border-[#E8E7EA] dark:border-[#333333] border">
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-[#272727] dark:text-white text-lg font-bold">
            Total Properties
          </h3>
          <p className="text-[#07838F] text-3xl font-bold">
            {realEstateData?.portfolio_summary.total_properties || 0}
          </p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-[#272727] dark:text-white text-lg font-bold">
            Outstanding Loans
          </h3>
          <p className="text-[#07838F] text-3xl font-bold">
            ${realEstateData?.portfolio_summary.total_loan_amount_million || 0}B
          </p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-[#272727] dark:text-white text-lg font-bold">
            Avg LTV Ratio
          </h3>
          <p className="text-[#07838F] text-3xl font-bold">
            {realEstateData?.portfolio_summary.average_loan_to_value_ratio || 0}
          </p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-[#272727] dark:text-white text-lg font-bold">
            Weighted Data Quality
          </h3>
          <p className="text-[#07838F] text-3xl font-bold">
            {realEstateData?.portfolio_summary.weighted_data_quality_score || "-"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PortfolioSummary;