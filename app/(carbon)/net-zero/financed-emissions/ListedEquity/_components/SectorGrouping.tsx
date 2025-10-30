"use client";

import { FileSpreadsheet, FileText, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Requests } from "@/lib/api/index";

interface Holding {
  company: string;
  ticker: string;
  value: string;
  emissions: string;
  dataSource: string;
}

interface SectorData {
  sector: string;
  numberOfHoldings: string;
  totalMarketValue: string;
  avgMarketCap: string;
  subSectorFocus: string;
  dataAvailability: string;
  bondEquityMix: string;
}

interface Sector {
  id: number;
  sectorData: SectorData;
  holdings: Holding[];
}

interface AnalysisData {
  total_financed_emissions: number;
  emission_intensity: number;
  carbon_footprint: number;
  weighted_carbon_intensity: number;
}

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
      const responseData = await Requests.PCAF.equityCorporateBonds(requestData)
      if(responseData){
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
      <div className="flex flex-col gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900">
        <h3 className="text-xl font-bold dark:text-white">
          Portfolio Holdings by Sector
        </h3>
        {sectors.map((sector, sectorIndex) => (
          <div
            key={sector.id}
            className="flex flex-col gap-4 border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-900"
          >
            <div className="flex justify-between items-end gap-5">
              <div className="flex-1">
                <Label htmlFor={`sector-${sectorIndex}`} className="mb-2">
                  Sector <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={sector.sectorData.sector}
                  onValueChange={(value) =>
                    handleSectorDataChange(sectorIndex, "sector", value)
                  }
                >
                  <SelectTrigger className="w-[200px] border-[#E5E7EB]" id={`sector-${sectorIndex}`}>
                    <SelectValue placeholder="Select a sector" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E5E7EB]">
                    <SelectItem value="Technology">Technology</SelectItem>
                    <SelectItem value="Healthcare">Healthcare</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="Consumer Discretionary">
                      Consumer Discretionary
                    </SelectItem>
                    <SelectItem value="Energy">Energy</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {sectors.length > 1 && (
                <Button
                  variant="ghost"
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() => handleDeleteSector(sectorIndex)}
                >
                  Delete <Trash2 className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div>
                <Label htmlFor={`holdings-${sectorIndex}`} className="mb-2">
                  Number of Holdings <span className="text-red-500">*</span>
                </Label>
                <Input
                  id={`holdings-${sectorIndex}`}
                  placeholder="e.g., 50"
                  value={sector.sectorData.numberOfHoldings}
                  onChange={(e) =>
                    handleSectorDataChange(
                      sectorIndex,
                      "numberOfHoldings",
                      e.target.value
                    )
                  }
                  className="border-[#E5E7EB]"
                />
              </div>
              <div>
                <Label htmlFor={`market-value-${sectorIndex}`} className="mb-2">
                  Total Market Value ($M){" "}
                  <span className="text-red-500">*</span>
                </Label>
                <Input
                  id={`market-value-${sectorIndex}`}
                  placeholder="e.g., 500"
                  value={sector.sectorData.totalMarketValue}
                  onChange={(e) =>
                    handleSectorDataChange(
                      sectorIndex,
                      "totalMarketValue",
                      e.target.value
                    )
                  }
                  className="border-[#E5E7EB]"
                />
              </div>
              <div>
                <Label htmlFor={`market-cap-${sectorIndex}`} className="mb-2">
                  Avg Market Cap ($B) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id={`market-cap-${sectorIndex}`}
                  placeholder="e.g., 50"
                  value={sector.sectorData.avgMarketCap}
                  onChange={(e) =>
                    handleSectorDataChange(
                      sectorIndex,
                      "avgMarketCap",
                      e.target.value
                    )
                  }
                  className="border-[#E5E7EB]"
                />
                <p className="text-xs text-gray-500 mt-1">
                  For EVIC calculation
                </p>
              </div>
              <div>
                <Label htmlFor={`subsector-${sectorIndex}`} className="mb-2">
                  Sub-Sector Focus <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={sector.sectorData.subSectorFocus}
                  onValueChange={(value) =>
                    handleSectorDataChange(sectorIndex, "subSectorFocus", value)
                  }
                >
                  <SelectTrigger className="w-full border-[#E5E7EB]" id={`subsector-${sectorIndex}`}>
                    <SelectValue placeholder="Select a technology" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E5E7EB]">
                    <SelectItem value="Software">Software</SelectItem>
                    <SelectItem value="Hardware">Hardware</SelectItem>
                    <SelectItem value="Semiconductors">Semiconductors</SelectItem>
                    <SelectItem value="Internet Services">
                      Internet Services
                    </SelectItem>
                    <SelectItem value="FinTech">FinTech</SelectItem>
                    <SelectItem value="Mixed">Mixed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor={`data-avail-${sectorIndex}`} className="mb-2">
                  Data Availability <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={sector.sectorData.dataAvailability}
                  onValueChange={(value) =>
                    handleSectorDataChange(
                      sectorIndex,
                      "dataAvailability",
                      value
                    )
                  }
                >
                  <SelectTrigger className="w-full border-[#E5E7EB]" id={`data-avail-${sectorIndex}`}>
                    <SelectValue placeholder="Select availability" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E5E7EB]">
                    <SelectItem value="High (> 75% report)">
                      High (&#62; 75% report)
                    </SelectItem>
                    <SelectItem value="Medium (25% - < 75% report)">
                      Medium (25% - &#60; 75% report)
                    </SelectItem>
                    <SelectItem value="Low (< 25% report)">
                      Low (&#60; 25% report)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor={`bond-equity-${sectorIndex}`} className="mb-2">
                  Bond/Equity Mix <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={sector.sectorData.bondEquityMix}
                  onValueChange={(value) =>
                    handleSectorDataChange(sectorIndex, "bondEquityMix", value)
                  }
                >
                  <SelectTrigger className="w-[200px] border-[#E5E7EB]" id={`bond-equity-${sectorIndex}`}>
                    <SelectValue placeholder="Select mix" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-[#E5E7EB]">
                    <SelectItem value="100% Equity">100% Equity</SelectItem>
                    <SelectItem value="75% Equity / 25% Bond">
                      75% Equity / 25% Bond
                    </SelectItem>
                    <SelectItem value="50% Equity / 50% Bond">
                      50% Equity / 50% Bond
                    </SelectItem>
                    <SelectItem value="25% Equity / 75% Bond">
                      25% Equity / 75% Bond
                    </SelectItem>
                    <SelectItem value="100% Bond">100% Bond</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <p className="bg-teal-50 dark:bg-teal-950 text-gray-800 dark:text-teal-400 font-semibold p-4 rounded-lg mt-4">
              Group Emissions Estimate:{" "}
              <span className="font-medium">- tCO₂e </span>
            </p>
            <div className="flex flex-col gap-4">
              <h3 className="text-xl font-bold">Major Holdings (Optional)</h3>
              <div className="border border-[#d5d5d5] rounded-lg overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th className="px-4 py-2 text-left text-sm font-semibold border-b">Company</th>
                      <th className="px-4 py-2 text-left text-sm font-semibold border-b">Ticker</th>
                      <th className="px-4 py-2 text-left text-sm font-semibold border-b">Value ($M)</th>
                      <th className="px-4 py-2 text-left text-sm font-semibold border-b">Emissions (tCO₂e)</th>
                      <th className="px-4 py-2 text-left text-sm font-semibold border-b">Data Source</th>
                      <th className="px-4 py-2 text-left text-sm font-semibold border-b">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sector.holdings.map((holding, holdingIndex) => (
                      <tr key={holdingIndex} className="border-b">
                        <td className="px-4 py-2">
                          <Input
                            value={holding.company}
                            placeholder="Company name"
                            onChange={(e) =>
                              handleInputChange(
                                sectorIndex,
                                holdingIndex,
                                "company",
                                e.target.value
                              )
                            }
                            className="border-[#E5E7EB]"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <Input
                            value={holding.ticker}
                            placeholder="Ticker"
                            onChange={(e) =>
                              handleInputChange(
                                sectorIndex,
                                holdingIndex,
                                "ticker",
                                e.target.value
                              )
                            }
                            className="border-[#E5E7EB]"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <Input
                            value={holding.value}
                            placeholder="0"
                            onChange={(e) =>
                              handleInputChange(
                                sectorIndex,
                                holdingIndex,
                                "value",
                                e.target.value
                              )
                            }
                            className="border-[#E5E7EB]"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <Input
                            value={holding.emissions}
                            placeholder="0"
                            onChange={(e) =>
                              handleInputChange(
                                sectorIndex,
                                holdingIndex,
                                "emissions",
                                e.target.value
                              )
                            }
                            className="border-[#E5E7EB]"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <Select
                            value={holding.dataSource}
                            onValueChange={(value) =>
                              handleInputChange(
                                sectorIndex,
                                holdingIndex,
                                "dataSource",
                                value
                              )
                            }
                          >
                            <SelectTrigger className="w-full border-[#E5E7EB]">
                              <SelectValue placeholder="Select source" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-[#E5E7EB]">
                              <SelectItem value="Reported">Reported</SelectItem>
                              <SelectItem value="Estimated">Estimated</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                        <td className="px-4 py-2 text-center">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() =>
                              handleDeleteHolding(sectorIndex, holdingIndex)
                            }
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="flex justify-between">
              <Button
                onClick={() => handleAddHolding(sectorIndex)}
                variant="outline"
                className="text-teal-600 border-teal-600 hover:bg-teal-50"
              >
                + Add Holding
              </Button>
            </div>
          </div>
        ))}
        <div className="flex justify-start">
          <Button
            onClick={handleAddSector}
            variant="outline"
            className="text-teal-600 border-teal-600 hover:bg-teal-50"
          >
            + Add Sector
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900">
        <h2 className="text-lg font-semibold dark:text-white">
          Emission Factor Settings
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="primary-data-source" className="mb-2">
              Primary Data Source <span className="text-red-500">*</span>
            </Label>
            <Select
              value={primaryDataSource}
              onValueChange={setPrimaryDataSource}
            >
              <SelectTrigger className="w-full border-[#E5E7EB]" id="primary-data-source">
                <SelectValue placeholder="Select a source" />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#E5E7EB]">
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
              Reporting Year <span className="text-red-500">*</span>
            </Label>
            <Select value={reportingYear} onValueChange={setReportingYear}>
              <SelectTrigger className="w-full border-[#E5E7EB]" id="reporting-year">
                <SelectValue placeholder="Select a year" />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#E5E7EB]">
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
              EVIC Date Alignment <span className="text-red-500">*</span>
            </Label>
            <Input
              id="evic-alignment"
              placeholder="Year-end values"
              value={evicAlignment}
              onChange={(e) => setEvicAlignment(e.target.value)}
              className="border-[#E5E7EB]"
            />
            <p className="text-xs text-gray-500 mt-1">
              Must match emissions reporting period
            </p>
          </div>
          <div>
            <Label htmlFor="missing-data" className="mb-2">
              Missing Data Treatment <span className="text-red-500">*</span>
            </Label>
            <Select
              value={missingDataTreatment}
              onValueChange={setMissingDataTreatment}
            >
              <SelectTrigger className="w-full border-[#E5E7EB]" id="missing-data">
                <SelectValue placeholder="Select a treatment" />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#E5E7EB]">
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

      <Button
        onClick={handleCalculate}
        className="w-full bg-teal-600 text-white hover:bg-teal-700"
      >
        Calculate Portfolio Emissions
      </Button>

      {error && <p className="text-red-500 mt-2">Error: {error.message}</p>}

      {analysisData && (
        <div className="mt-4 flex flex-col gap-4 p-4 bg-teal-50 dark:bg-teal-950 border border-gray-200 dark:border-gray-700 rounded-lg">
          <h3 className="text-gray-800 dark:text-white text-xl font-bold">
            PCAF Portfolio Emissions Results
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 p-4">
            <div className="flex flex-col">
              <h3 className="text-gray-800 dark:text-white text-lg font-bold">
                Total Financed Emissions
              </h3>
              <p className="text-[#07838F] text-lg font-bold">
                {analysisData.total_financed_emissions}{" "}
                <span className="text-[#6B7280] text-md font-normal">
                  tCO₂e
                </span>
              </p>
            </div>
            <div className="flex flex-col">
              <h3 className="text-gray-800 dark:text-white text-lg font-bold">
                Emission Intensity
              </h3>
              <p className="text-teal-600 text-lg font-bold">
                {analysisData.emission_intensity}{" "}
                <span className="text-gray-500 text-md font-normal">
                  tCO₂e/$M
                </span>
              </p>
            </div>
            <div className="flex flex-col">
              <h3 className="text-gray-800 dark:text-white text-lg font-bold">
                Carbon Footprint
              </h3>
              <p className="text-teal-600 text-lg font-bold">
                {analysisData.carbon_footprint}{" "}
                <span className="text-gray-500 text-xs font-normal">
                  tCO₂e/$M invested
                </span>
              </p>
            </div>
            <div className="flex flex-col">
              <h3 className="text-gray-800 dark:text-white text-lg font-bold">
                Weighted Carbon Intensity
              </h3>
              <p className="text-teal-600 text-lg font-bold">
                {analysisData.weighted_carbon_intensity}{" "}
                <span className="text-gray-500 text-xs font-normal">
                  tCO₂e/$M revenue
                </span>
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1 text-teal-600 border-teal-600 hover:bg-teal-600 hover:text-white"
            >
              <FileSpreadsheet className="mr-2 h-4 w-4" />
              Export to Excel
            </Button>
            <Button
              variant="outline"
              className="flex-1 text-teal-600 border-teal-600 hover:bg-teal-600 hover:text-white"
            >
              <FileText className="mr-2 h-4 w-4" />
              Export PDF Report
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SectorGrouping;