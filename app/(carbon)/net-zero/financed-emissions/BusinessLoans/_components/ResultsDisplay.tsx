import { FileSpreadsheet, FileText } from "lucide-react";
import type React from "react";
import { Button } from "@/components/ui/button";

interface AnalysisData {
  total_financed_emissions: number;
  emission_intensity?: number;
  portfolio_coverage?: number;
  weighted_data_quality?: number;
  sector_breakdown?: Array<{
    name: string;
    borrower_count: number;
    outstanding_amount: number;
    emissions: number;
    percentage_of_total?: number;
  }>;
  methodology_notes?: string[];
}

interface ResultsDisplayProps {
  analysisData: AnalysisData;
}

const formatNumber = (num: number | null | undefined): string => {
  if (num === null || num === undefined) return "-";
  return num.toLocaleString();
};

const formatLargeNumber = (num: number | null | undefined): string => {
  if (num === null || num === undefined) return "0";
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toFixed(1);
};

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ analysisData }) => {
  return (
    <div className="mt-4 flex flex-col gap-4 p-4 bg-primary/10 border border-border-muted rounded-lg">
      <h3 className="text-text text-xl font-bold">Portfolio Emissions Results</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 rounded-lg bg-bg-1 border border-border-muted p-4">
        <div className="flex flex-col">
          <h3 className="text-text text-lg font-bold">Total Financed Emissions</h3>
          <p className="text-primary text-3xl font-bold">
            {formatLargeNumber(analysisData.total_financed_emissions)}{" "}
            <span className="text-text-muted text-xs font-normal">tCO₂e</span>
          </p>
        </div>
        <div className="flex flex-col">
          <h3 className="text-text text-lg font-bold">Emission Intensity</h3>
          <p className="text-primary text-3xl font-bold">
            {analysisData.emission_intensity?.toFixed(2) || "0"}{" "}
            <span className="text-text-muted text-xs font-normal">tCO₂e/$M</span>
          </p>
        </div>
        <div className="flex flex-col">
          <h3 className="text-text text-lg font-bold">Coverage Rate</h3>
          <p className="text-primary text-3xl font-bold">
            {analysisData.portfolio_coverage?.toFixed(0) || "0"}%
          </p>
        </div>
        <div className="flex flex-col">
          <h3 className="text-text text-lg font-bold">Weighted Data Quality</h3>
          <p className="text-primary text-3xl font-bold">
            {analysisData.weighted_data_quality?.toFixed(1) || "-"}
          </p>
        </div>
      </div>

      {analysisData.sector_breakdown && analysisData.sector_breakdown.length > 0 && (
        <div className="flex flex-col gap-4 p-4 bg-bg-3 border border-border-muted rounded-lg">
          <h4 className="text-text font-semibold">Emissions by Industry Sector</h4>
          {analysisData.sector_breakdown.map((sector, index) => (
            <div
              key={index}
              className="flex justify-between items-center p-3 bg-bg-1 rounded border border-border"
            >
              <div className="flex-1">
                <h5 className="font-medium text-text">{sector.name}</h5>
                <p className="text-sm text-text-muted">
                  {formatNumber(sector.borrower_count)} borrowers • $
                  {formatLargeNumber(sector.outstanding_amount)}M outstanding
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">
                  {formatLargeNumber(sector.emissions)} tCO₂e
                </p>
                <p className="text-sm text-text-muted">
                  {sector.percentage_of_total?.toFixed(1)}% of total
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {analysisData.methodology_notes && analysisData.methodology_notes.length > 0 && (
        <div className="flex flex-col gap-4 p-4 bg-bg-3 border border-border-muted rounded-lg">
          <h4 className="text-text font-semibold">Methodology Notes:</h4>
          {analysisData.methodology_notes.map((note, index) => (
            <p key={index} className="text-sm text-text-muted">
              • {note}
            </p>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        <Button
          variant="outline"
          className="flex-1 bg-bg-1 text-primary border-primary hover:bg-primary hover:text-bg-1"
        >
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          Export to Excel
        </Button>
        <Button
          variant="outline"
          className="flex-1 bg-bg-1 text-primary border-primary hover:bg-primary hover:text-bg-1"
        >
          <FileText className="mr-2 h-4 w-4" />
          Export PDF Report
        </Button>
      </div>
    </div>
  );
};