import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface EmissionSettingsProps {
  primaryDataSource: string;
  reportingYear: string;
  evicAlignment: string;
  missingDataTreatment: string;
  onPrimaryDataSourceChange: (value: string) => void;
  onReportingYearChange: (value: string) => void;
  onEvicAlignmentChange: (value: string) => void;
  onMissingDataTreatmentChange: (value: string) => void;
}

const EmissionSettings = ({
  primaryDataSource,
  reportingYear,
  evicAlignment,
  missingDataTreatment,
  onPrimaryDataSourceChange,
  onReportingYearChange,
  onEvicAlignmentChange,
  onMissingDataTreatmentChange,
}: EmissionSettingsProps) => {
  return (
    <div className="flex flex-col gap-4 p-4 border border-border-muted rounded-lg bg-background">
      <h2 className="text-lg font-semibold text-text">
        Emission Factor Settings
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <Label htmlFor="primary-data-source" className="mb-2">
            Primary Data Source <span className="text-danger">*</span>
          </Label>
          <Select
            value={primaryDataSource}
            onValueChange={onPrimaryDataSourceChange}
          >
            <SelectTrigger className="w-full text-text border-border" id="primary-data-source">
              <SelectValue placeholder="Select a source" />
            </SelectTrigger>
            <SelectContent className="bg-background text-text border-border">
              <SelectItem value="CDP (Carbon Disclosure Project)">
                CDP (Carbon Disclosure Project)
              </SelectItem>
              <SelectItem value="Bloomberg ESG">Bloomberg ESG</SelectItem>
              <SelectItem value="Refinitiv ESG">Refinitiv ESG</SelectItem>
              <SelectItem value="Mixed Sources">Mixed Sources</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="reporting-year" className="mb-2">
            Reporting Year <span className="text-danger">*</span>
          </Label>
          <Select value={reportingYear} onValueChange={onReportingYearChange}>
            <SelectTrigger className="w-full border-border" id="reporting-year">
              <SelectValue placeholder="Select a year" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              <SelectItem value="2023 (Latest Available)">
                2023 (Latest Available)
              </SelectItem>
              <SelectItem value="2022">2022</SelectItem>
              <SelectItem value="2021">2021</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="evic-alignment" className="mb-2">
            EVIC Date Alignment <span className="text-danger">*</span>
          </Label>
          <Input
            id="evic-alignment"
            placeholder="Year-end values"
            value={evicAlignment}
            onChange={(e) => onEvicAlignmentChange(e.target.value)}
            className="border-border"
          />
          <p className="text-xs text-text-muted mt-1">
            Must match emissions reporting period
          </p>
        </div>
        <div>
          <Label htmlFor="missing-data" className="mb-2">
            Missing Data Treatment <span className="text-danger">*</span>
          </Label>
          <Select
            value={missingDataTreatment}
            onValueChange={onMissingDataTreatmentChange}
          >
            <SelectTrigger className="w-full border-border" id="missing-data">
              <SelectValue placeholder="Select a treatment" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              <SelectItem value="Use Sector Average">
                Use Sector Average
              </SelectItem>
              <SelectItem value="Use Peer Group Data">
                Use Peer Group Data
              </SelectItem>
              <SelectItem value="Exclude from Calculation">
                Exclude from Calculation
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default EmissionSettings;