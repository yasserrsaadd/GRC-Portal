"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X } from "lucide-react";

interface Country {
  code: string;
  name: string;
  flag: string;
  emissions_latest: number;
  total_debt: number;
  gdp_intensity: number;
}

interface Group {
  id: string | number;
  country_code: string;
  holdings_value: string | number;
  avg_maturity: string | number;
}

interface CountryCardProps {
  group: Group;
  countries: Country[];
  onRemove: (id: string | number) => void;
  onChange: (id: string | number, field: string, value: string) => void;
}

const CountryCard: React.FC<CountryCardProps> = ({
  group,
  countries,
  onRemove,
  onChange,
}) => {
  const selectedCountry =
    countries?.find((c) => c.code === group.country_code) || null;

  return (
    <div className="border border-border-muted p-4 rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-3 gap-4">
        <div className="flex-1 space-y-2">
          <Label htmlFor={`country-${group.id}`}>
            Country <span className="text-danger">*</span>
          </Label>
          <Select
            value={group.country_code || ""}
            onValueChange={(value) => onChange(group.id, "country_code", value)}
          >
            <SelectTrigger id={`country-${group.id}`} className="w-[250px] border-border">
              <SelectValue placeholder="Select a country" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              {(countries || []).map((c) => (
                <SelectItem key={c.code} value={c.code}>
                  {c.flag} {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <button
          onClick={() => onRemove(group.id)}
          className="bg-danger-muted text-danger hover:bg-danger-hover w-8 h-8 rounded-full transition flex items-center justify-center mt-7"
          aria-label="Remove country"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="grid gap-4 mb-3">
        <div className="space-y-2">
          <Label htmlFor={`holdings-${group.id}`}>
            Holdings ($M) <span className="text-danger">*</span>
          </Label>
          <Input
            id={`holdings-${group.id}`}
            value={group.holdings_value || ""}
            onChange={(e) =>
              onChange(group.id, "holdings_value", e.target.value)
            }
            placeholder="0"
            type="text"
            className="border-border"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`maturity-${group.id}`}>
            Average Maturity (years) <span className="text-danger">*</span>
          </Label>
          <Input
            id={`maturity-${group.id}`}
            value={group.avg_maturity || ""}
            onChange={(e) =>
              onChange(group.id, "avg_maturity", e.target.value)
            }
            placeholder="5"
            type="text"
            className="border-border"
          />
        </div>
      </div>
      {selectedCountry && (
        <div className="text-sm bg-background p-4 rounded-xl space-y-1">
          <p>
            <span className="font-bold">Emissions:</span>{" "}
            {selectedCountry.emissions_latest} MtCO₂e
          </p>
          <p>
            <span className="font-bold">Debt:</span> $
            {selectedCountry.total_debt}B
          </p>
          <p>
            <span className="font-bold">Intensity:</span>{" "}
            {selectedCountry.gdp_intensity} tCO₂e/$M GDP
          </p>
        </div>
      )}
    </div>
  );
};

export default CountryCard;