import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface PortfolioSummary {
  total_loan_amount_million: number;
  emission_intensity_tco2e_per_million_usd: number;
  total_properties: number;
}

interface CategoryBreakdown {
  building_emissions_tco2e: number;
  category_name: string;
  loan_amount_million: number;
  loan_to_value_ratio: number;
  data_quality_score: number;
  property_count: number;
}

interface Results {
  portfolio_summary: PortfolioSummary;
  category_breakdown: CategoryBreakdown[];
}

interface ResultProps {
  results: Results;
}

const Result: React.FC<ResultProps> = ({ results }) => {
  return (
    <div className="flex flex-col gap-4 rounded-[10px] bg-background p-4 border-border-muted border">
      <h2 className="text-2xl text-text font-bold">
        PCAF Real Estate Results
      </h2>
      <div>
        <div className="flex justify-between divide-x divide-solid gap-4 rounded-lg bg-bg-1 border-border-muted border">
          <div className="flex-1 p-4 flex flex-col">
            <h3 className="text-text text-lg font-bold">
              Total Loan Amount
            </h3>
            <div className="flex gap-2">
              <p className="text-primary text-3xl font-bold">
                {results.portfolio_summary.total_loan_amount_million}
              </p>
              <span className="self-end text-text-subtle">$M</span>
            </div>
          </div>
          <div className="flex-1 p-4 flex flex-col">
            <h3 className="text-text text-lg font-bold">
              Emission Intensity
            </h3>
            <div className="flex gap-2">
              <p className="text-primary text-3xl font-bold">
                {results.portfolio_summary.emission_intensity_tco2e_per_million_usd}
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
                {results.portfolio_summary.total_properties}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 rounded-[10px] bg-bg-1 p-4 border-border-muted border">
        <h3 className="text-xl font-bold text-text">
          Category Breakdown
        </h3>
        <Table>
          <TableHeader>
            <TableRow className="bg-bg-1 dark:bg-[#1E1E1E] text-text font-bold">
              <TableHead>Name</TableHead>
              <TableHead>Loan Amount ($M)</TableHead>
              <TableHead>LTV rate</TableHead>
              <TableHead>Data Quality</TableHead>
              <TableHead>Property Count</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {results.category_breakdown.map((item) => (
              <TableRow
                key={item.category_name}
                className="text-text font-bold"
              >
                <TableCell>{item.category_name}</TableCell>
                <TableCell>{item.loan_amount_million}</TableCell>
                <TableCell>{item.loan_to_value_ratio}</TableCell>
                <TableCell>{item.data_quality_score}</TableCell>
                <TableCell>{item.property_count}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Result;
