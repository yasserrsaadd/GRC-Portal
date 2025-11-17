import { Button } from "@/components/ui/button";
import { FileSpreadsheet, FileText } from "lucide-react";
import { AnalysisData } from "./types";

interface ResultsDisplayProps {
  analysisData: AnalysisData;
}

const ResultsDisplay = ({ analysisData }: ResultsDisplayProps) => {
  return (
    <div className="mt-4 flex flex-col gap-4 p-4 bg-bg-2 border border-border-subtle rounded-lg">
      <h3 className="text-text text-xl font-bold">
        PCAF Portfolio Emissions Results
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 rounded-lg bg-bg-2 border border-border-subtle p-4">
        <div className="flex flex-col">
          <h3 className="text-text text-lg font-bold">
            Total Financed Emissions
          </h3>
          <p className="text-primary text-lg font-bold">
            {analysisData.total_financed_emissions}{" "}
            <span className="text-text-muted text-md font-normal">
              tCO₂e
            </span>
          </p>
        </div>
        <div className="flex flex-col">
          <h3 className="text-text text-lg font-bold">
            Emission Intensity
          </h3>
          <p className="text-primary text-lg font-bold">
            {analysisData.emission_intensity}{" "}
            <span className="text-text-muted text-md font-normal">
              tCO₂e/$M
            </span>
          </p>
        </div>
        <div className="flex flex-col">
          <h3 className="text-text text-lg font-bold">
            Carbon Footprint
          </h3>
          <p className="text-primary text-lg font-bold">
            {analysisData.carbon_footprint}{" "}
            <span className="text-text-muted text-xs font-normal">
              tCO₂e/$M invested
            </span>
          </p>
        </div>
        <div className="flex flex-col">
          <h3 className="text-text text-lg font-bold">
            Weighted Carbon Intensity
          </h3>
          <p className="text-primary text-lg font-bold">
            {analysisData.weighted_carbon_intensity}{" "}
            <span className="text-text-muted text-xs font-normal">
              tCO₂e/$M revenue
            </span>
          </p>
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          className="flex-1 text-primary border-primary hover:bg-primary hover:text-bg-1"
        >
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          Export to Excel
        </Button>
        <Button
          variant="outline"
          className="flex-1 text-primary border-primary hover:bg-primary hover:text-bg-1"
        >
          <FileText className="mr-2 h-4 w-4" />
          Export PDF Report
        </Button>
      </div>
    </div>
  );
};

export default ResultsDisplay;