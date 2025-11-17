"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Settings {
  data_source: string;
  reporting_year: string;
  include_lulucf: string;
}

interface EmissionSettingsProps {
  settings: Settings;
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
}

const EmissionSettings: React.FC<EmissionSettingsProps> = ({
  settings,
  setSettings,
}) => {
  const selectOptions = {
    dataSourceOptions: [
      { value: "unfccc", label: "UNFCCC National Inventories" },
      { value: "worldbank", label: "World Bank Data" },
      { value: "edgar", label: "EDGAR Database" },
      { value: "mixed", label: "Mixed Sources" },
    ],
    reportingYearOptions: [
      { value: "2023", label: "2023 Latest" },
      { value: "2022", label: "2022" },
      { value: "2021", label: "2021" },
      { value: "2020", label: "2020" },
    ],
    includeLandUseOptions: [
      { value: "yes", label: "Yes (Include LULUCF)" },
      { value: "no", label: "No (Recommended)" },
    ],
  };

  return (
    <div className="bg-background border border-border-muted p-4 rounded-[10px]">
      <h2 className="text-2xl font-bold mb-4">
        Emission Data Settings
      </h2>
      <div className="grid grid-cols-3 gap-4 mt-4">
        <div className="space-y-2">
          <Label htmlFor="data-source">
            Data Source <span className="text-danger">*</span>
          </Label>
          <Select
            value={settings.data_source}
            onValueChange={(value) =>
              setSettings({ ...settings, data_source: value })
            }
          >
            <SelectTrigger className="w-full border-border" id="data-source">
              <SelectValue placeholder="Select data source" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              {selectOptions.dataSourceOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="reporting-year">
            Reporting Year <span className="text-danger">*</span>
          </Label>
          <Select
            value={settings.reporting_year}
            onValueChange={(value) =>
              setSettings({ ...settings, reporting_year: value })
            }
          >
            <SelectTrigger className="w-full border-border" id="reporting-year">
              <SelectValue placeholder="Select reporting year" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              {selectOptions.reportingYearOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="include-lulucf">
            Include Land Use Emissions? <span className="text-danger">*</span>
          </Label>
          <Select
            value={settings.include_lulucf}
            onValueChange={(value) =>
              setSettings({ ...settings, include_lulucf: value })
            }
          >
            <SelectTrigger className="w-full border-border" id="include-lulucf">
              <SelectValue placeholder="Select option" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              {selectOptions.includeLandUseOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default EmissionSettings;