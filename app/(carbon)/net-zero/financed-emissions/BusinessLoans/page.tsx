"use client";

import { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileSpreadsheet, FileText } from "lucide-react";
import Requests from "@/lib/api/index";

// Types
interface Sector {
  id: number;
  name: string;
  collapsed: boolean;
  borrowers: string;
  outstanding: string;
  avgAssets: string;
  subSector: string;
  revenueSize: string;
  dataSource: string;
  emissionFactorSource: string;
  scope1and2: number;
  scope3: number;
}

interface LargeBorrower {
  id: number;
  companyName: string;
  outstandingLoan: string;
  totalAssets: string;
  annualEmissions: string;
  isEditing: boolean;
}

interface AnalysisData {
  totalBorrowers?: number;
  outstandingLoans?: number;
  industrySectors?: number;
  avgDataQuality?: string;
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

const BusinessLoansView = () => {
  return (
    <div>
      <div className="flex flex-col gap-4">
        <PortfolioSummary />
        <SectorGrouping />
      </div>
    </div>
  );
};

const PortfolioSummary = ({ analysisData }: { analysisData?: AnalysisData }) => {
  return (
    <div className="flex flex-col gap-4 rounded-[10px] bg-white dark:bg-[#1E1E1E] p-4 border border-[#E8E7EA] dark:border-[#333333]">
      <div className="flex justify-between divide-x-2 divide-solid dark:divide-[#333333] gap-4 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#E8E7EA] dark:border-[#333333]">
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-[#272727] dark:text-white text-lg font-bold">
            Total Borrowers
          </h3>
          <p className="text-[#07838F] text-3xl font-bold">
            {analysisData?.totalBorrowers || 0}
          </p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-[#272727] dark:text-white text-lg font-bold">
            Outstanding Loans
          </h3>
          <p className="text-[#07838F] text-3xl font-bold">
            ${analysisData?.outstandingLoans || 0}B
          </p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-[#272727] dark:text-white text-lg font-bold">
            Industry Sectors
          </h3>
          <p className="text-[#07838F] text-3xl font-bold">
            {analysisData?.industrySectors || 0}
          </p>
        </div>
        <div className="flex-1 p-4 flex flex-col items-center">
          <h3 className="text-[#272727] dark:text-white text-lg font-bold">
            Avg Data Quality
          </h3>
          <p className="text-[#07838F] text-3xl font-bold">
            {analysisData?.avgDataQuality || "-"}
          </p>
        </div>
      </div>
    </div>
  );
};

const SectorGrouping = () => {
  const [showResults, setShowResults] = useState(false);
  const [googleHover, setGoogleHover] = useState(false);
  const [pdfHover, setPdfHover] = useState(false);
  const [loading, setLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [sectors, setSectors] = useState<Sector[]>([
    {
      id: 1,
      name: "Manufacturing",
      collapsed: false,
      borrowers: "",
      outstanding: "",
      avgAssets: "",
      subSector: "",
      revenueSize: "",
      dataSource: "",
      emissionFactorSource: "PCAF Database - Manufacturing",
      scope1and2: 250,
      scope3: 450,
    },
  ]);

  const [largeBorrowers, setLargeBorrowers] = useState<LargeBorrower[]>([
    {
      id: 1,
      companyName: "",
      outstandingLoan: "",
      totalAssets: "",
      annualEmissions: "",
      isEditing: false,
    },
  ]);

  const companyNameInputRef = useRef<HTMLInputElement>(null);

  const handleSectorInputChange = (sectorId: number, field: keyof Sector, value: string) => {
    setSectors(
      sectors.map((sector) =>
        sector.id === sectorId ? { ...sector, [field]: value } : sector
      )
    );
  };

  const handleBorrowerInputChange = (borrowerId: number, field: keyof LargeBorrower, value: string) => {
    setLargeBorrowers(
      largeBorrowers.map((borrower) =>
        borrower.id === borrowerId ? { ...borrower, [field]: value } : borrower
      )
    );
  };

  const addSector = (sectorName: string) => {
    const newSector: Sector = {
      id: sectors.length + 1,
      name: sectorName,
      collapsed: false,
      borrowers: "",
      outstanding: "",
      avgAssets: "",
      subSector: "",
      revenueSize: "",
      dataSource: "",
      emissionFactorSource: `PCAF Database - ${sectorName}`,
      scope1and2: 250,
      scope3: 450,
    };
    setSectors([...sectors, newSector]);
  };

  const removeSector = (sectorId: number) => {
    setSectors(sectors.filter((sector) => sector.id !== sectorId));
  };

  const toggleCollapse = (sectorId: number) => {
    setSectors(
      sectors.map((sector) =>
        sector.id === sectorId
          ? { ...sector, collapsed: !sector.collapsed }
          : sector
      )
    );
  };

  const addLargeBorrower = () => {
    const newBorrower: LargeBorrower = {
      id: largeBorrowers.length + 1,
      companyName: "",
      outstandingLoan: "",
      totalAssets: "",
      annualEmissions: "",
      isEditing: true,
    };
    setLargeBorrowers([...largeBorrowers, newBorrower]);
  };

  const removeLargeBorrower = (borrowerId: number) => {
    setLargeBorrowers(
      largeBorrowers.filter((borrower) => borrower.id !== borrowerId)
    );
  };

  const toggleEditBorrower = (borrowerId: number) => {
    setLargeBorrowers(
      largeBorrowers.map((borrower) =>
        borrower.id === borrowerId
          ? { ...borrower, isEditing: !borrower.isEditing }
          : borrower
      )
    );
  };

  const saveBorrower = (borrowerId: number) => {
    const borrower = largeBorrowers.find((b) => b.id === borrowerId);
    if (!borrower?.companyName.trim()) {
      alert("Please enter a company name before saving.");
      companyNameInputRef.current?.focus();
      return;
    }
    setLargeBorrowers(
      largeBorrowers.map((b) =>
        b.id === borrowerId ? { ...b, isEditing: false } : b
      )
    );
  };

  useEffect(() => {
    const editingBorrower = largeBorrowers.find((b) => b.isEditing);
    if (editingBorrower) {
      companyNameInputRef.current?.focus();
    }
  }, [largeBorrowers]);

  const prepareApiData = () => {
    const sectorGroups = sectors
      .filter((sector) => sector.borrowers && sector.outstanding)
      .map((sector) => ({
        sector_id: sector.id,
        sector_name: sector.name,
        main_sector: sector.name.toLowerCase(),
        sub_sector: sector.subSector || "general",
        borrower_count: parseInt(sector.borrowers) || 0,
        total_outstanding: parseFloat(sector.outstanding) || 0.0,
        avg_borrower_assets: parseFloat(sector.avgAssets) || 0.0,
        size_category: sector.revenueSize || "medium",
        data_source: sector.dataSource || "sector_specific",
        include_scope3: false,
      }));

    const largeBorrowersData = largeBorrowers
      .filter((borrower) => borrower.companyName && borrower.outstandingLoan)
      .map((borrower) => ({
        company_name: borrower.companyName,
        loan_amount: parseFloat(borrower.outstandingLoan) || 0.0,
        total_assets: parseFloat(borrower.totalAssets) || 0.0,
        annual_emissions: parseInt(borrower.annualEmissions) || 0,
        scope3_emissions: 0,
        data_quality_score: 2,
      }));

    return {
      calculation_method: "sector",
      sector_groups: sectorGroups,
      large_borrowers: largeBorrowersData,
      include_scope3: false,
    };
  };

const validateFields = (): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    if (sectors.length === 0) {
      errors.push("Please add at least one sector.");
      return { isValid: false, errors };
    }

    sectors.forEach((sector, index) => {
      if (!sector.borrowers || sector.borrowers.trim() === "") {
        errors.push(`Sector "${sector.name}": Number of Borrowers is required.`);
      }
      if (!sector.outstanding || sector.outstanding.trim() === "") {
        errors.push(`Sector "${sector.name}": Total Outstanding is required.`);
      }
      if (!sector.avgAssets || sector.avgAssets.trim() === "") {
        errors.push(`Sector "${sector.name}": Avg Borrower Assets is required.`);
      }
      if (!sector.subSector || sector.subSector.trim() === "") {
        errors.push(`Sector "${sector.name}": Sub-Sector is required.`);
      }
      if (!sector.revenueSize || sector.revenueSize.trim() === "") {
        errors.push(`Sector "${sector.name}": Revenue Size Category is required.`);
      }
      if (!sector.dataSource || sector.dataSource.trim() === "") {
        errors.push(`Sector "${sector.name}": Data Source is required.`);
      }
    });

    largeBorrowers.forEach((borrower, index) => {
      const hasAnyField = borrower.companyName || borrower.outstandingLoan || 
                          borrower.totalAssets || borrower.annualEmissions;
      
      if (hasAnyField) {
        if (!borrower.companyName || borrower.companyName.trim() === "") {
          errors.push(`Large Borrower ${index + 1}: Company Name is required.`);
        }
        if (!borrower.outstandingLoan || borrower.outstandingLoan.trim() === "") {
          errors.push(`Large Borrower ${index + 1}: Outstanding Loan is required.`);
        }
        if (!borrower.totalAssets || borrower.totalAssets.trim() === "") {
          errors.push(`Large Borrower ${index + 1}: Total Assets is required.`);
        }
        if (!borrower.annualEmissions || borrower.annualEmissions.trim() === "") {
          errors.push(`Large Borrower ${index + 1}: Annual Emissions is required.`);
        }
      }
    });

    return { isValid: errors.length === 0, errors };
  };


  const calculatePortfolioEmissions = async () => {
    const validation = validateFields();
    
    if (!validation.isValid) {
      setError("Please fill all required fields");
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const requestData = prepareApiData();

      const responseData = await Requests.PCAF.businessLoans(requestData);
      setAnalysisData(responseData);
      setShowResults(true);
    } catch (error) {
      console.error("Error calculating portfolio emissions:", error);
      setError("Error calculating portfolio emissions");
    }
  };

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

  return (
    <div>
      <div className="flex flex-col gap-4 p-4 border border-[#E8E7EA] dark:border-[#333333] rounded-lg bg-[#F9F9F9] dark:bg-[#1E1E1E]">
        <div>
          <h3 className="text-xl font-bold dark:text-white">
            Loan Portfolio by Sector
          </h3>
          <p className="text-[#999999] text-sm">
            Group your business loans by industry sector. Emission factors are
            based on PCAF sector averages.
          </p>
        </div>
        {sectors.map((sector) => (
          <div
            key={sector.id}
            className="flex flex-col gap-4 border border-[#E8E7EA] dark:border-[#333333] rounded-lg p-4 bg-[#FAFAFA] dark:bg-[#1E1E1E]"
          >
            <div className="flex justify-between">
              <h4 className="text-lg font-semibold dark:text-white">
                {sector.name}
              </h4>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  className="bg-[#A6B7B8] hover:bg-[#82898a] text-white"
                  onClick={() => toggleCollapse(sector.id)}
                >
                  {sector.collapsed ? "Expand" : "Collapse"}
                </Button>
                <Button
                  variant="destructive"
                  className="bg-[#FFE9E9] hover:bg-[#EA0B0B] text-[#EA0B0B] hover:text-white"
                  onClick={() => removeSector(sector.id)}
                >
                  Remove
                </Button>
              </div>
            </div>
            {!sector.collapsed && (
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`borrowers-${sector.id}`}>
                    Number of Borrowers <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id={`borrowers-${sector.id}`}
                    placeholder="e.g., 150"
                    value={sector.borrowers}
                    onChange={(e) =>
                      handleSectorInputChange(sector.id, "borrowers", e.target.value)
                    }
                    className="dark:bg-[#2d2d2d] dark:text-white border-[#E5E7EB]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`outstanding-${sector.id}`}>
                    Total Outstanding ($M) <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id={`outstanding-${sector.id}`}
                    placeholder="e.g., 250.5"
                    value={sector.outstanding}
                    onChange={(e) =>
                      handleSectorInputChange(sector.id, "outstanding", e.target.value)
                    }
                    className="dark:bg-[#2d2d2d] dark:text-white border-[#E5E7EB]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`avgAssets-${sector.id}`}>
                    Avg Borrower Assets ($M) <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id={`avgAssets-${sector.id}`}
                    placeholder="e.g., 500"
                    value={sector.avgAssets}
                    onChange={(e) =>
                      handleSectorInputChange(sector.id, "avgAssets", e.target.value)
                    }
                    className="dark:bg-[#2d2d2d] dark:text-white border-[#E5E7EB]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`subSector-${sector.id}`}>
                    Sub-Sector <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={sector.subSector}
                    onValueChange={(value) =>
                      handleSectorInputChange(sector.id, "subSector", value)
                    }
                  >
                    <SelectTrigger className="dark:bg-[#2d2d2d] border-[#E5E7EB] dark:text-white w-full">
                      <SelectValue placeholder="Select sub-sector" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-[#2d2d2d] border-[#E5E7EB]">
                      {["Software", "Hardware", "Semiconductors", "Internet Services", "FinTech", "Mixed"].map((item) => (
                        <SelectItem key={item} value={item} className="dark:text-white">
                          {item}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`revenueSize-${sector.id}`}>
                    Revenue Size Category <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id={`revenueSize-${sector.id}`}
                    placeholder="Small (< $50M revenue)"
                    value={sector.revenueSize}
                    onChange={(e) =>
                      handleSectorInputChange(sector.id, "revenueSize", e.target.value)
                    }
                    className="dark:bg-[#2d2d2d] dark:text-white border-[#E5E7EB]"
                  />
                </div>
                <div className="space-y-2 w-full">
                  <Label htmlFor={`dataSource-${sector.id}`}>
                    Data Source <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={sector.dataSource}
                    onValueChange={(value) =>
                      handleSectorInputChange(sector.id, "dataSource", value)
                    }
                  >
                    <SelectTrigger className="dark:bg-[#2d2d2d] border-[#E5E7EB] dark:text-white w-full">
                      <SelectValue placeholder="sector_specific" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-[#2d2d2d] border-[#E5E7EB]">
                      {["sector_specific", "reported", "general_sector"].map((item) => (
                        <SelectItem key={item} value={item} className="dark:text-white">
                          {item}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="p-4 bg-[#07838F1A] rounded-lg col-span-3">
                  <div className="grid grid-cols-3 justify-between text-[#272727] dark:text-white font-bold">
                    <p>Emission Factor Source</p>
                    <p>Scope 1 & 2 Intensity</p>
                    <p>Scope 3 (Optional)</p>
                  </div>
                  <hr className="border-[#1C889C] my-4" />
                  <div className="grid grid-cols-3 items-center justify-center text-[#07838F] font-medium">
                    <p>{sector.emissionFactorSource}</p>
                    <p>{sector.scope1and2} tCO₂e/$M revenue</p>
                    <p>{sector.scope3} tCO₂e/$M revenue</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
        <div className="flex justify-start">
          <Button
            variant="secondary"
            className="bg-[#07838F1A] text-[#07838F] hover:bg-[#07838F] hover:text-white"
            onClick={() => addSector("Energy")}
          >
            + Add industry sector
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4 border border-[#E8E7EA] dark:border-[#333333] rounded-lg bg-[#F9F9F9] dark:bg-[#1E1E1E] mt-4">
        <h2 className="text-lg font-semibold dark:text-white">Sectors</h2>
        <div className="grid grid-cols-5 gap-4">
          {[
            "Energy",
            "Materials",
            "Industrials",
            "Consumer Discretionary",
            "Consumer Staples",
            "Health Care",
            "Financials",
            "Information Technology",
            "Communication Services",
            "Utilities",
            "Real Estate",
          ].map((sectorName) => (
            <Button
              key={sectorName}
              variant="secondary"
              className="w-full bg-[#07838F1A] text-[#07838F] hover:bg-[#07838F] hover:text-white mt-4"
              onClick={() => addSector(sectorName)}
            >
              + {sectorName}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4 border border-[#E8E7EA] dark:border-[#333333] rounded-lg bg-[#F9F9F9] dark:bg-[#1E1E1E] mt-4">
        <div>
          <h3 className="text-xl font-bold dark:text-white">
            Large Borrowers (Optional)
          </h3>
          <p className="text-[#999999] dark:text-[#CCCCCC] text-sm">
            Add specific data for your largest borrowers where emissions data is available
          </p>
        </div>
        {largeBorrowers.map((borrower) => (
          <div
            key={borrower.id}
            className="flex flex-col gap-4 p-4 border border-[#E8E7EA] dark:border-[#333333] rounded-lg bg-[#F9F9F9] dark:bg-[#1E1E1E]"
          >
            <div className="flex justify-between">
              <h4 className="text-lg font-semibold dark:text-white">
                {borrower.companyName || "Company Name"}
              </h4>
              <div className="flex gap-2">
                {borrower.isEditing ? (
                  <>
                    <Button
                      variant="secondary"
                      className="bg-[#07838F1A] text-[#07838F] hover:bg-[#07838F] hover:text-white"
                      onClick={() => saveBorrower(borrower.id)}
                    >
                      Save
                    </Button>
                    <Button
                      variant="destructive"
                      className="bg-[#FFE9E9] hover:bg-[#EA0B0B] text-[#EA0B0B] hover:text-white"
                      onClick={() => toggleEditBorrower(borrower.id)}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="secondary"
                      className="bg-[#07838F1A] text-[#07838F] hover:bg-[#07838F] hover:text-white"
                      onClick={() => toggleEditBorrower(borrower.id)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      className="bg-[#FFE9E9] hover:bg-[#EA0B0B] text-[#EA0B0B] hover:text-white"
                      onClick={() => removeLargeBorrower(borrower.id)}
                    >
                      Remove
                    </Button>
                  </>
                )}
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor={`companyName-${borrower.id}`}>
                  Company Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id={`companyName-${borrower.id}`}
                  placeholder="e.g., ABC Manufacturing Corp"
                  value={borrower.companyName}
                  onChange={(e) =>
                    handleBorrowerInputChange(borrower.id, "companyName", e.target.value)
                  }
                  disabled={!borrower.isEditing}
                  ref={borrower.isEditing ? companyNameInputRef : null}
                  className="dark:bg-[#2d2d2d] dark:text-white border-[#E5E7EB]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`outstandingLoan-${borrower.id}`}>
                  Outstanding Loan ($M) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id={`outstandingLoan-${borrower.id}`}
                  placeholder="e.g., 50"
                  value={borrower.outstandingLoan}
                  onChange={(e) =>
                    handleBorrowerInputChange(borrower.id, "outstandingLoan", e.target.value)
                  }
                  disabled={!borrower.isEditing}
                  className="dark:bg-[#2d2d2d] dark:text-white border-[#E5E7EB]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`totalAssets-${borrower.id}`}>
                  Total Assets ($M) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id={`totalAssets-${borrower.id}`}
                  placeholder="e.g., 500"
                  value={borrower.totalAssets}
                  onChange={(e) =>
                    handleBorrowerInputChange(borrower.id, "totalAssets", e.target.value)
                  }
                  disabled={!borrower.isEditing}
                  className="dark:bg-[#2d2d2d] dark:text-white border-[#E5E7EB]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`annualEmissions-${borrower.id}`}>
                  Annual Emissions (tCO₂e) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id={`annualEmissions-${borrower.id}`}
                  placeholder="e.g., 25000"
                  value={borrower.annualEmissions}
                  onChange={(e) =>
                    handleBorrowerInputChange(borrower.id, "annualEmissions", e.target.value)
                  }
                  disabled={!borrower.isEditing}
                  className="dark:bg-[#2d2d2d] dark:text-white border-[#E5E7EB]"
                />
                <p className="text-xs text-[#999999]">Scope 1 & 2 emissions</p>
              </div>
            </div>
          </div>
        ))}
        <div>
          <Button
            variant="secondary"
            className="bg-[#07838F1A] text-[#07838F] hover:bg-[#066B7A] hover:text-white mt-4"
            onClick={addLargeBorrower}
          >
            + Add Large Borrower
          </Button>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      <Button
        onClick={calculatePortfolioEmissions}
        className="w-full bg-[#07838F] text-white hover:bg-[#066B7A] mt-4"
        disabled={loading}
      >
        {loading ? "Calculating..." : "Calculate Portfolio Emissions"}
      </Button>

      {showResults && analysisData && (
        <div className="mt-4 flex flex-col gap-4 p-4 bg-[#07838F1A] border border-[#E8E7EA] dark:border-[#333333] rounded-lg">
          <h3 className="text-[#272727] dark:text-white text-xl font-bold">
            Portfolio Emissions Results
          </h3>
          <div className="flex justify-between divide-x-2 px-8 divide-solid gap-4 rounded-lg bg-white dark:bg-[#1E1E1E] border border-[#E8E7EA] dark:border-[#333333]">
            <div className="flex-1 p-4 flex flex-col">
              <h3 className="text-[#272727] dark:text-white text-lg font-bold">
                Total Financed Emissions
              </h3>
              <p className="text-[#07838F] text-3xl font-bold">
                {formatLargeNumber(analysisData.total_financed_emissions)}{" "}
                <span className="text-[#6B7280] text-xs font-normal">tCO₂e</span>
              </p>
            </div>
            <div className="flex-1 p-4 flex flex-col">
              <h3 className="text-[#272727] dark:text-white text-lg font-bold">
                Emission Intensity
              </h3>
              <p className="text-[#07838F] text-3xl font-bold">
                {analysisData.emission_intensity?.toFixed(2) || "0"}{" "}
                <span className="text-[#6B7280] text-xs font-normal">tCO₂e/$M</span>
              </p>
            </div>
            <div className="flex-1 p-4 flex flex-col">
              <h3 className="text-[#272727] dark:text-white text-lg font-bold">
                Coverage Rate
              </h3>
              <p className="text-[#07838F] text-3xl font-bold">
                {analysisData.portfolio_coverage?.toFixed(0) || "0"}%
              </p>
            </div>
            <div className="flex-1 p-4 flex flex-col">
              <h3 className="text-[#272727] dark:text-white text-lg font-bold">
                Weighted Data Quality
              </h3>
              <p className="text-[#07838F] text-3xl font-bold">
                {analysisData.weighted_data_quality?.toFixed(1) || "-"}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 p-4 bg-[#F8F8F8] dark:bg-[#1E1E1E] border border-[#E8E7EA] dark:border-[#333333] rounded-lg">
            <h4 className="text-[#272727] dark:text-white font-semibold">
              Emissions by Industry Sector
            </h4>
            {analysisData.sector_breakdown?.map((sector, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-3 bg-white dark:bg-[#1E1E1E] rounded border"
              >
                <div className="flex-1">
                  <h5 className="font-medium dark:text-white">{sector.name}</h5>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {formatNumber(sector.borrower_count)} borrowers • $
                    {formatLargeNumber(sector.outstanding_amount)}M outstanding
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#07838F]">
                    {formatLargeNumber(sector.emissions)} tCO₂e
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {sector.percentage_of_total?.toFixed(1)}% of total
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 p-4 bg-[#F8F8F8] dark:bg-[#1E1E1E] border border-[#E8E7EA] dark:border-[#333333] rounded-lg">
            <h4 className="text-[#272727] dark:text-white font-semibold">
              Methodology Notes:
            </h4>
            {analysisData.methodology_notes?.map((note, index) => (
              <p
                key={index}
                className="text-sm text-gray-700 dark:text-[#CCCCCC]"
              >
                • {note}
              </p>
            ))}
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="w-full rounded-md bg-white hover:bg-[#07838F] text-[#07838F] hover:text-white"
              onMouseEnter={() => setGoogleHover(true)}
              onMouseLeave={() => setGoogleHover(false)}
            >
              <FileSpreadsheet className="mr-2 h-4 w-4" />
              Export to Excel
            </Button>
            <Button
              variant="outline"
              className="w-full rounded-md bg-white hover:bg-[#07838F] text-[#07838F] hover:text-white"
              onMouseEnter={() => setPdfHover(true)}
              onMouseLeave={() => setPdfHover(false)}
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

export default BusinessLoansView;