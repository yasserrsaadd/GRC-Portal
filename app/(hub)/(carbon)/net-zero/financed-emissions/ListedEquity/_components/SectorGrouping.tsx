"use client";

import { FileSpreadsheet, FileText, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Requests } from "@/lib/api/index";
import { Sector, SectorData, Holding, AnalysisData } from "./types";
import SectorCard from "./SectorCard";
import EmissionSettings from "./EmissionSettings";
import ResultsDisplay from "./ResultsDisplay";

const SectorGrouping = () => {
  const [sectors, setSectors] = useState<Sector[]>([
    {
      id: Date.now(),
      sectorData: {
        sector: "",
        numberOfHoldings: "",
        totalMarketValue: "",
        avgMarketCap: "",
        subSectorFocus: "",
        dataAvailability: "",
        bondEquityMix: "",
      },
      holdings: [
        { company: "", ticker: "", value: "", emissions: "", dataSource: "" },
      ],
    },
  ]);
  const [primaryDataSource, setPrimaryDataSource] = useState("");
  const [reportingYear, setReportingYear] = useState("");
  const [evicAlignment, setEvicAlignment] = useState("");
  const [missingDataTreatment, setMissingDataTreatment] = useState("");
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const handleSectorDataChange = (
    sectorIndex: number,
    field: keyof SectorData,
    value: string
  ) => {
    setSectors((prevSectors) => {
      const newSectors = [...prevSectors];
      newSectors[sectorIndex].sectorData = {
        ...newSectors[sectorIndex].sectorData,
        [field]: value,
      };
      return newSectors;
    });
  };

  const handleInputChange = (
    sectorIndex: number,
    holdingIndex: number,
    field: keyof Holding,
    value: string
  ) => {
    setSectors((prevSectors) => {
      const newSectors = [...prevSectors];
      const newHoldings = [...newSectors[sectorIndex].holdings];
      newHoldings[holdingIndex] = {
        ...newHoldings[holdingIndex],
        [field]: value,
      };
      newSectors[sectorIndex].holdings = newHoldings;
      return newSectors;
    });
  };

  const handleDeleteHolding = (sectorIndex: number, holdingIndex: number) => {
    setSectors((prevSectors) => {
      const newSectors = [...prevSectors];
      newSectors[sectorIndex].holdings = newSectors[
        sectorIndex
      ].holdings.filter((_, i) => i !== holdingIndex);
      return newSectors;
    });
  };

  const handleAddHolding = (sectorIndex: number) => {
    setSectors((prevSectors) => {
      const newSectors = [...prevSectors];
      newSectors[sectorIndex].holdings = [
        ...newSectors[sectorIndex].holdings,
        { company: "", ticker: "", value: "", emissions: "", dataSource: "" },
      ];
      return newSectors;
    });
  };

  const handleAddSector = () => {
    setSectors((prevSectors) => [
      ...prevSectors,
      {
        id: Date.now(),
        sectorData: {
          sector: "",
          numberOfHoldings: "",
          totalMarketValue: "",
          avgMarketCap: "",
          subSectorFocus: "",
          dataAvailability: "",
          bondEquityMix: "",
        },
        holdings: [
          { company: "", ticker: "", value: "", emissions: "", dataSource: "" },
        ],
      },
    ]);
  };

  const handleDeleteSector = (sectorIndex: number) => {
    setSectors((prevSectors) =>
      prevSectors.filter((_, i) => i !== sectorIndex)
    );
  };

  const handleCalculate = async () => {
    const hasEmptySectors = sectors.some(
      (sector) =>
        !sector.sectorData.sector ||
        !sector.sectorData.numberOfHoldings ||
        !sector.sectorData.totalMarketValue ||
        !sector.sectorData.avgMarketCap ||
        !sector.sectorData.subSectorFocus ||
        !sector.sectorData.dataAvailability ||
        !sector.sectorData.bondEquityMix
    );

    if (hasEmptySectors || !primaryDataSource || !reportingYear || !missingDataTreatment) {
      setError(new Error("Please fill in all required fields"));
      return;
    }

    const requestData = {
      calculation_date: new Date().toISOString().split('T')[0],
      reporting_period: reportingYear.split(" ")[0] || "2023",
      emission_scope: "123",
      settings: {
        data_source: primaryDataSource.toLowerCase().replace(/[()]/g, '').replace(/\s+/g, '_'),
        evic_alignment: evicAlignment || "yearend",
        missing_data_treatment: missingDataTreatment.toLowerCase().replace(/\s+/g, '_'),
        currency: "USD",
      },
      sectors: sectors.map((sector) => ({
        sector_id: sector.sectorData.sector.toLowerCase().replace(/\s+/g, '_'),
        sector_name: sector.sectorData.sector,
        holdings_count: parseInt(sector.sectorData.numberOfHoldings) || 0,
        total_market_value:
          (parseFloat(sector.sectorData.totalMarketValue) || 0) * 1000000,
        average_market_cap:
          (parseFloat(sector.sectorData.avgMarketCap) || 0) * 1000000000,
        sub_sector: sector.sectorData.subSectorFocus,
        data_availability: sector.sectorData.dataAvailability,
        asset_mix: {
          equity_percentage:
            parseFloat(
              sector.sectorData.bondEquityMix
                ?.split("/")[0]
                ?.trim()
                ?.replace("% Equity", "")
                ?.replace("%", "")
            ) || 0,
          bond_percentage:
            parseFloat(
              sector.sectorData.bondEquityMix
                ?.split("/")[1]
                ?.trim()
                ?.replace("% Bond", "")
                ?.replace("%", "")
            ) || 0,
        },
        major_holdings: sector.holdings
          .filter(h => h.company || h.ticker || h.value)
          .map((holding) => ({
            company_name: holding.company || "",
            ticker: holding.ticker || "",
            value: (parseFloat(holding.value) || 0) * 1000000,
            emissions: parseFloat(holding.emissions) || 0,
            data_source: holding.dataSource || "",
          })),
      })),
    };

    setError(null);
    try {
      const responseData = await Requests.PCAF.equityCorporateBonds(requestData);
      if (responseData) {
        setAnalysisData(responseData);
      }
      setError(null);
    } catch (error) {
      console.error("Error calculating emissions:", error);
      setError(error instanceof Error ? error : new Error("An unknown error occurred"));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 p-4 border border-border-muted rounded-lg bg-bg-2">
        <h3 className="text-xl font-bold text-text">
          Portfolio Holdings by Sector
        </h3>
        {sectors.map((sector, sectorIndex) => (
          <SectorCard
            key={sector.id}
            sectorIndex={sectorIndex}
            sectorData={sector.sectorData}
            holdings={sector.holdings}
            showDelete={sectors.length > 1}
            onSectorDataChange={(field, value) =>
              handleSectorDataChange(sectorIndex, field, value)
            }
            onHoldingChange={(holdingIndex, field, value) =>
              handleInputChange(sectorIndex, holdingIndex, field, value)
            }
            onDeleteHolding={(holdingIndex) =>
              handleDeleteHolding(sectorIndex, holdingIndex)
            }
            onAddHolding={() => handleAddHolding(sectorIndex)}
            onDeleteSector={() => handleDeleteSector(sectorIndex)}
          />
        ))}
        <div className="flex justify-start">
          <Button
            onClick={handleAddSector}
            variant="outline"
            className="text-primary border-0 bg-primary/10 hover:bg-primary/20"
          >
            + Add Sector
          </Button>
        </div>
      </div>

      <EmissionSettings
        primaryDataSource={primaryDataSource}
        reportingYear={reportingYear}
        evicAlignment={evicAlignment}
        missingDataTreatment={missingDataTreatment}
        onPrimaryDataSourceChange={setPrimaryDataSource}
        onReportingYearChange={setReportingYear}
        onEvicAlignmentChange={setEvicAlignment}
        onMissingDataTreatmentChange={setMissingDataTreatment}
      />

      <Button
        onClick={handleCalculate}
        className="w-full bg-primary text-bg-1 hover:bg-primary-hover"
      >
        Calculate Portfolio Emissions
      </Button>

      {error && <p className="text-danger mt-2">Error: {error.message}</p>}

      {analysisData && <ResultsDisplay analysisData={analysisData} />}
    </div>
  );
};

export default SectorGrouping;