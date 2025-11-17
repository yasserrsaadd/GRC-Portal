"use client";

import { Button } from "@/components/ui/button";
import Requests from "@/lib/api/index";
import { useState } from "react";

import { LargeBorrower, LargeBorrowerCard } from "./_components/LargeBorrowerCard";
import PortfolioSummary from "./_components/PortfolioSummary";
import { ResultsDisplay } from "./_components/ResultsDisplay";
import { SectorButtons } from "./_components/SectorButtons";
import { Sector, SectorCard } from "./_components/SectorCard";
import { AnalysisData } from "./_components/types";

const BusinessLoansView = () => {
  const [showResults, setShowResults] = useState(false);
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

  const handleSectorInputChange = (sectorId: number, field: keyof Sector, value: string) => {
    setSectors(sectors.map((sector) =>
      sector.id === sectorId ? { ...sector, [field]: value } : sector
    ));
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
    setSectors(sectors.map((sector) =>
      sector.id === sectorId ? { ...sector, collapsed: !sector.collapsed } : sector
    ));
  };

  const handleBorrowerInputChange = (borrowerId: number, field: keyof LargeBorrower, value: string) => {
    setLargeBorrowers(largeBorrowers.map((borrower) =>
      borrower.id === borrowerId ? { ...borrower, [field]: value } : borrower
    ));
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
    setLargeBorrowers(largeBorrowers.filter((borrower) => borrower.id !== borrowerId));
  };

  const toggleEditBorrower = (borrowerId: number) => {
    setLargeBorrowers(largeBorrowers.map((borrower) =>
      borrower.id === borrowerId ? { ...borrower, isEditing: !borrower.isEditing } : borrower
    ));
  };

  const saveBorrower = (borrowerId: number) => {
    const borrower = largeBorrowers.find((b) => b.id === borrowerId);
    if (!borrower?.companyName.trim()) {
      alert("Please enter a company name before saving.");
      return;
    }
    setLargeBorrowers(largeBorrowers.map((b) =>
      b.id === borrowerId ? { ...b, isEditing: false } : b
    ));
  };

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

    sectors.forEach((sector) => {
      if (!sector.borrowers?.trim()) errors.push(`Sector "${sector.name}": Number of Borrowers is required.`);
      if (!sector.outstanding?.trim()) errors.push(`Sector "${sector.name}": Total Outstanding is required.`);
      if (!sector.avgAssets?.trim()) errors.push(`Sector "${sector.name}": Avg Borrower Assets is required.`);
      if (!sector.subSector?.trim()) errors.push(`Sector "${sector.name}": Sub-Sector is required.`);
      if (!sector.revenueSize?.trim()) errors.push(`Sector "${sector.name}": Revenue Size Category is required.`);
      if (!sector.dataSource?.trim()) errors.push(`Sector "${sector.name}": Data Source is required.`);
    });

    largeBorrowers.forEach((borrower, index) => {
      const hasAnyField = borrower.companyName || borrower.outstandingLoan ||
        borrower.totalAssets || borrower.annualEmissions;

      if (hasAnyField) {
        if (!borrower.companyName?.trim()) errors.push(`Large Borrower ${index + 1}: Company Name is required.`);
        if (!borrower.outstandingLoan?.trim()) errors.push(`Large Borrower ${index + 1}: Outstanding Loan is required.`);
        if (!borrower.totalAssets?.trim()) errors.push(`Large Borrower ${index + 1}: Total Assets is required.`);
        if (!borrower.annualEmissions?.trim()) errors.push(`Large Borrower ${index + 1}: Annual Emissions is required.`);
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
      if (responseData.success === true) {
        setAnalysisData(responseData.data.data);
        setShowResults(true);
      } else {
        setError(responseData.message || "No data returned from API");
      }
    } catch (error) {
      console.error("Error calculating portfolio emissions:", error);
      setError("Error calculating portfolio emissions");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <PortfolioSummary
        totalBorrowers={analysisData?.totalBorrowers}
        outstandingLoans={analysisData?.outstandingLoans}
        industrySectors={analysisData?.industrySectors}
        avgDataQuality={analysisData?.avgDataQuality}
      />

      <div className="flex flex-col gap-4 p-4 border border-border-muted rounded-lg bg-background">
        <div>
          <h3 className="text-xl font-bold text-text">Loan Portfolio by Sector</h3>
          <p className="text-text-muted text-sm">
            Group your business loans by industry sector. Emission factors are based on PCAF sector averages.
          </p>
        </div>

        {sectors.map((sector) => (
          <SectorCard
            key={sector.id}
            sector={sector}
            onInputChange={handleSectorInputChange}
            onToggleCollapse={toggleCollapse}
            onRemove={removeSector}
          />
        ))}

        <div className="flex justify-start">
          <Button
            variant="outline"
            className="bg-primary/10 text-primary border-primary hover:bg-primary hover:text-bg-1"
            onClick={() => addSector("Energy")}
          >
            + Add industry sector
          </Button>
        </div>
      </div>

      <SectorButtons onAddSector={addSector} />

      <div className="flex flex-col gap-4 p-4 border border-border-muted rounded-lg bg-background">
        <div>
          <h3 className="text-xl font-bold text-text">Large Borrowers (Optional)</h3>
          <p className="text-text-muted text-sm">
            Add specific data for your largest borrowers where emissions data is available
          </p>
        </div>

        {largeBorrowers.map((borrower) => (
          <LargeBorrowerCard
            key={borrower.id}
            borrower={borrower}
            onInputChange={handleBorrowerInputChange}
            onSave={saveBorrower}
            onToggleEdit={toggleEditBorrower}
            onRemove={removeLargeBorrower}
          />
        ))}

        <div>
          <Button
            variant="outline"
            className="bg-primary/10 text-primary border-primary hover:bg-primary hover:text-bg-1"
            onClick={addLargeBorrower}
          >
            + Add Large Borrower
          </Button>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-danger-muted border border-danger text-bg-1 rounded">
          {error}
        </div>
      )}

      <Button
        onClick={calculatePortfolioEmissions}
        className="w-full bg-primary text-bg-1 hover:bg-primary-hover"
        disabled={loading}
        type="button"
      >
        {loading ? "Calculating..." : "Calculate Portfolio Emissions"}
      </Button>

      {showResults && analysisData && <ResultsDisplay analysisData={analysisData} />}
    </div>
  );
};

export default BusinessLoansView;