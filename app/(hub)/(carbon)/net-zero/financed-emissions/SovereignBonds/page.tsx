"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import DevelopedMarkets from "./_components/DevelopedMarkets";
import EmergingMarkets from "./_components/EmergingMarkets";
import PortfolioSummary from "./_components/PortfolioSummary";
import EmissionSettings from "./_components/EmissionSettings";
import SovereignBondsResults from "./_components/SovereignBondsResults";
import Requests from "@/lib/api/index";

interface Country {
  code: string;
  name: string;
  flag: string;
  emissions_latest: number;
  total_debt: number;
  gdp_intensity: number;
  market_type: string;
}

interface Group {
  id: number;
  country_code: string;
  holdings_value: string | number;
  avg_maturity: string | number;
}

interface Settings {
  reporting_year: string;
  include_lulucf: string;
  data_source: string;
}

interface Holding {
  country_code: string;
  holdings_value: number;
  avg_maturity: number;
}

interface RequestData {
  holdings: Holding[];
  settings: Settings;
  method: string;
}

const SovereignBondsView: React.FC = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [developedGroups, setDevelopedGroups] = useState<Group[]>([]);
  const [emergingGroups, setEmergingGroups] = useState<Group[]>([]);
  const [settings, setSettings] = useState<Settings>({
    reporting_year: "2023",
    include_lulucf: "yes",
    data_source: "unfccc",
  });
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string>("");

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await Requests.PCAF.getSovereignBondsCountries();
        if (response.success === true) {
          setCountries(response.data.countries);
        }
      } catch (error: any) {
        console.error("Error fetching countries:", error);
        setError(error.message);
      }
    };
    fetchCountries();
  }, []);

  const validate = (): boolean => {
    let isValid = true;
    let errorMessage = "";

    if (developedGroups.length === 0 && emergingGroups.length === 0) {
      isValid = false;
      errorMessage +=
        "At least one country must be added in Developed or Emerging Markets. ";
    }

    const allGroups = [...developedGroups, ...emergingGroups];
    allGroups.forEach((group, index) => {
      if (!group.country_code) {
        isValid = false;
        errorMessage += `Group ${index + 1}: Country selection is required. `;
      }
      if (!group.holdings_value || isNaN(parseFloat(String(group.holdings_value)))) {
        isValid = false;
        errorMessage += `Group ${
          index + 1
        }: Holdings value is required and must be a number. `;
      }
      if (!group.avg_maturity || isNaN(parseFloat(String(group.avg_maturity)))) {
        isValid = false;
        errorMessage += `Group ${
          index + 1
        }: Average maturity is required and must be a number. `;
      }
    });

    if (!settings.reporting_year) {
      isValid = false;
      errorMessage += "Settings: Reporting year is required. ";
    }
    if (!settings.include_lulucf) {
      isValid = false;
      errorMessage +=
        "Settings: Include land use emissions selection is required. ";
    }
    if (!settings.data_source) {
      isValid = false;
      errorMessage += "Settings: Data source is required. ";
    }

    setValidationError(errorMessage);
    return isValid;
  };

  const handleCalculate = async () => {
    if (!validate()) {
      return;
    }

    try {
      const holdings: Holding[] = [...developedGroups, ...emergingGroups].map(
        (group) => ({
          country_code: group.country_code,
          holdings_value: parseFloat(String(group.holdings_value)) || 0,
          avg_maturity: parseFloat(String(group.avg_maturity)) || 0,
        })
      );
      const requestData: RequestData = {
        holdings,
        settings,
        method: "manual",
      };
      const response = await Requests.PCAF.sovereignBonds(requestData);
        if (response.success === true) {
        setResults(response.data.results);
        setError(null);
        setValidationError("");
      }
    } catch (error: any) {
      console.error("Error calculating emissions:", error);
      setError(error.message);
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-4">
        <PortfolioSummary results={results} />
        <DevelopedMarkets
          countries={countries.filter((c) => c.market_type === "developed")}
          groups={developedGroups}
          setGroups={setDevelopedGroups}
        />
        <EmergingMarkets
          countries={countries.filter((c) => c.market_type === "emerging")}
          groups={emergingGroups}
          setGroups={setEmergingGroups}
        />
        <EmissionSettings settings={settings} setSettings={setSettings} />
        <Button
          onClick={handleCalculate}
          className="w-full bg-primary hover:bg-primary-hover px-6 py-2 rounded"
        >
          Calculate Portfolio Emissions
        </Button>
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {validationError && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Validation Error</AlertTitle>
            <AlertDescription>All fields are required.</AlertDescription>
          </Alert>
        )}
        {results && <SovereignBondsResults results={results} />}
      </div>
    </div>
  );
};

export default SovereignBondsView;