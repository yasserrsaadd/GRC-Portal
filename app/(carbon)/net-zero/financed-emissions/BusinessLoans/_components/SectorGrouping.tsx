"use client";

import { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { FileSpreadsheet, FileText } from "lucide-react";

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

const SectorGrouping = () => {
  const [showResults, setShowResults] = useState(false);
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

  const handleSectorInputChange = (
    sectorId: number,
    field: keyof Sector,
    value: string | number
  ) => {
    setSectors(
      sectors.map((sector) =>
        sector.id === sectorId ? { ...sector, [field]: value } : sector
      )
    );
  };

  const handleBorrowerInputChange = (
    borrowerId: number,
    field: keyof LargeBorrower,
    value: string
  ) => {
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

  const sectorsList = [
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
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 p-4 border border-border-muted rounded-lg bg-bg-2">
        <div>
          <h3 className="text-xl font-bold text-text">
            Loan Portfolio by Sector
          </h3>
          <p className="text-text-muted text-sm">
            Group your business loans by industry sector. Emission factors are
            based on PCAF sector averages.
          </p>
        </div>
        {sectors.map((sector) => (
          <div
            key={sector.id}
            className="flex flex-col gap-4 border border-border-muted rounded-lg p-4 bg-bg-3"
          >
            <div className="flex justify-between">
              <h4 className="text-lg font-semibold text-text">
                {sector.name}
              </h4>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  className="bg-bg-4 hover:bg-bg-5 text-text"
                  onClick={() => toggleCollapse(sector.id)}
                >
                  {sector.collapsed ? "Expand" : "Collapse"}
                </Button>
                <Button
                  variant="destructive"
                  className="bg-danger-muted hover:bg-danger text-bg-1"
                  onClick={() => removeSector(sector.id)}
                >
                  Remove
                </Button>
              </div>
            </div>
            {!sector.collapsed && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor={`borrowers-${sector.id}`}>
                    Number of Borrowers
                  </Label>
                  <Input
                    id={`borrowers-${sector.id}`}
                    placeholder="e.g., 150"
                    value={sector.borrowers}
                    onChange={(e) =>
                      handleSectorInputChange(
                        sector.id,
                        "borrowers",
                        e.target.value
                      )
                    }
                    className="bg-bg-1 text-text border-border"
                  />
                </div>
                <div>
                  <Label htmlFor={`outstanding-${sector.id}`}>
                    Total Outstanding ($M)
                  </Label>
                  <Input
                    id={`outstanding-${sector.id}`}
                    placeholder="e.g., 250.5"
                    value={sector.outstanding}
                    onChange={(e) =>
                      handleSectorInputChange(
                        sector.id,
                        "outstanding",
                        e.target.value
                      )
                    }
                    className="bg-bg-1 text-text border-border"
                  />
                </div>
                <div>
                  <Label htmlFor={`assets-${sector.id}`}>
                    Avg Borrower Assets ($M)
                  </Label>
                  <Input
                    id={`assets-${sector.id}`}
                    placeholder="e.g., 500"
                    value={sector.avgAssets}
                    onChange={(e) =>
                      handleSectorInputChange(
                        sector.id,
                        "avgAssets",
                        e.target.value
                      )
                    }
                    className="bg-bg-1 text-text border-border"
                  />
                </div>
                <div className="w-full">
                  <Label htmlFor={`subsector-${sector.id}`}>Sub-Sector</Label>
                  <Select
                    value={sector.subSector}
                    onValueChange={(value) =>
                      handleSectorInputChange(sector.id, "subSector", value)
                    }
                  >
                    <SelectTrigger className="w-full bg-bg-1 text-text border-border" id={`subsector-${sector.id}`}>
                      <SelectValue placeholder="Select sub-sector" />
                    </SelectTrigger>
                    <SelectContent className="bg-bg-1 text-text border-border">
                      <SelectItem value="Software">Software</SelectItem>
                      <SelectItem value="Hardware">Hardware</SelectItem>
                      <SelectItem value="Semiconductors">
                        Semiconductors
                      </SelectItem>
                      <SelectItem value="Internet Services">
                        Internet Services
                      </SelectItem>
                      <SelectItem value="FinTech">FinTech</SelectItem>
                      <SelectItem value="Mixed">Mixed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor={`revenue-${sector.id}`}>
                    Revenue Size Category
                  </Label>
                  <Input
                    id={`revenue-${sector.id}`}
                    placeholder="Small (< $50M revenue)"
                    value={sector.revenueSize}
                    onChange={(e) =>
                      handleSectorInputChange(
                        sector.id,
                        "revenueSize",
                        e.target.value
                      )
                    }
                    className="bg-bg-1 text-text border-border"
                  />
                </div>
                <div>
                  <Label htmlFor={`datasource-${sector.id}`}>
                    Data Source
                  </Label>
                  <Input
                    id={`datasource-${sector.id}`}
                    placeholder="Some Reported Data (Score 2-3)"
                    value={sector.dataSource}
                    className="bg-bg-1 text-text border-border"
                    onChange={(e) =>
                      handleSectorInputChange(
                        sector.id,
                        "dataSource",
                        e.target.value
                      )
                    }
                  />
                </div>
                <div className="p-4 bg-primary/10 rounded-lg col-span-full">
                  <div className="grid grid-cols-3 justify-between text-text font-bold">
                    <p>Emission Factor Source</p>
                    <p>Scope 1 & 2 Intensity</p>
                    <p>Scope 3 (Optional)</p>
                  </div>
                  <hr className="border-primary my-4" />
                  <div className="grid grid-cols-3 items-center justify-center text-primary font-medium">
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
            variant="outline"
            className="bg-primary/10 text-primary border-primary hover:bg-primary hover:text-bg-1"
            onClick={() => addSector("Energy")}
          >
            + Add industry sector
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4 border border-border-muted rounded-lg bg-bg-2">
        <h2 className="text-lg font-semibold text-text">Sectors</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {sectorsList.map((sectorName) => (
            <Button
              key={sectorName}
              variant="outline"
              className="bg-primary/10 text-primary border-primary hover:bg-primary hover:text-bg-1"
              onClick={() => addSector(sectorName)}
            >
              + {sectorName}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4 border border-border-muted rounded-lg bg-bg-2">
        <div>
          <h3 className="text-xl font-bold text-text">
            Large Borrowers (Optional)
          </h3>
          <p className="text-text-muted text-sm">
            Add specific data for your largest borrowers where emissions data is
            available
          </p>
        </div>
        {largeBorrowers.map((borrower) => (
          <div
            key={borrower.id}
            className="flex flex-col gap-4 p-4 border border-border-muted rounded-lg bg-bg-3"
          >
            <div className="flex justify-between">
              <h4 className="text-lg font-semibold text-text">
                {borrower.companyName || "Company Name"}
              </h4>
              <div className="flex gap-2">
                {borrower.isEditing ? (
                  <>
                    <Button
                      variant="outline"
                      className="bg-primary/10 text-primary border-primary hover:bg-primary hover:text-bg-1"
                      onClick={() => saveBorrower(borrower.id)}
                    >
                      Save
                    </Button>
                    <Button
                      variant="outline"
                      className="bg-bg-4 hover:bg-bg-5 text-text border-border"
                      onClick={() => toggleEditBorrower(borrower.id)}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      className="bg-primary/10 text-primary border-primary hover:bg-primary hover:text-bg-1"
                      onClick={() => toggleEditBorrower(borrower.id)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      className="bg-danger-muted hover:bg-danger text-bg-1"
                      onClick={() => removeLargeBorrower(borrower.id)}
                    >
                      Remove
                    </Button>
                  </>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <Label htmlFor={`company-${borrower.id}`}>Company Name</Label>
                <Input
                  id={`company-${borrower.id}`}
                  placeholder="e.g., ABC Manufacturing Corp"
                  value={borrower.companyName}
                  onChange={(e) =>
                    handleBorrowerInputChange(
                      borrower.id,
                      "companyName",
                      e.target.value
                    )
                  }
                  disabled={!borrower.isEditing}
                  ref={borrower.isEditing ? companyNameInputRef : null}
                  className="bg-bg-1 text-text border-border"
                />
              </div>
              <div>
                <Label htmlFor={`loan-${borrower.id}`}>
                  Outstanding Loan ($M)
                </Label>
                <Input
                  id={`loan-${borrower.id}`}
                  placeholder="e.g., 50"
                  value={borrower.outstandingLoan}
                  onChange={(e) =>
                    handleBorrowerInputChange(
                      borrower.id,
                      "outstandingLoan",
                      e.target.value
                    )
                  }
                  disabled={!borrower.isEditing}
                  className="bg-bg-1 text-text border-border"
                />
              </div>
              <div>
                <Label htmlFor={`total-assets-${borrower.id}`}>
                  Total Assets ($M)
                </Label>
                <Input
                  id={`total-assets-${borrower.id}`}
                  placeholder="e.g., 500"
                  value={borrower.totalAssets}
                  onChange={(e) =>
                    handleBorrowerInputChange(
                      borrower.id,
                      "totalAssets",
                      e.target.value
                    )
                  }
                  disabled={!borrower.isEditing}
                  className="bg-bg-1 text-text border-border"
                />
              </div>
              <div>
                <Label htmlFor={`emissions-${borrower.id}`}>
                  Annual Emissions (tCO₂e)
                </Label>
                <Input
                  id={`emissions-${borrower.id}`}
                  placeholder="e.g., 25000"
                  value={borrower.annualEmissions}
                  onChange={(e) =>
                    handleBorrowerInputChange(
                      borrower.id,
                      "annualEmissions",
                      e.target.value
                    )
                  }
                  disabled={!borrower.isEditing}
                  className="bg-bg-1 text-text border-border"
                />
                <p className="text-xs text-text-muted mt-1">
                  Scope 1 & 2 emissions
                </p>
              </div>
            </div>
          </div>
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

      <Button
        onClick={(e) => {
          setShowResults(true);
        }}
        className="w-full bg-primary text-bg-1 hover:bg-primary-hover"
        type="button"
      >
        Calculate Portfolio Emissions
      </Button>

      {showResults && (
        <div className="mt-4 flex flex-col gap-4 p-4 bg-primary/10 border border-border-muted rounded-lg">
          <h3 className="text-text text-xl font-bold">
            Portfolio Emissions Results
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 rounded-lg bg-bg-1 border border-border-muted p-4">
            <div className="flex flex-col">
              <h3 className="text-text text-lg font-bold">
                Total Financed Emissions
              </h3>
              <p className="text-primary text-3xl font-bold">
                <span className="text-text-muted text-xs font-normal">MtCO₂e</span>
              </p>
            </div>
            <div className="flex flex-col">
              <h3 className="text-text text-lg font-bold">
                Emission Intensity
              </h3>
              <p className="text-primary text-3xl font-bold">
                <span className="text-text-muted text-xs font-normal">
                  tCO₂e/$M
                </span>
              </p>
            </div>
            <div className="flex flex-col">
              <h3 className="text-text text-lg font-bold">
                Coverage Rate
              </h3>
              <p className="text-primary text-3xl font-bold">%</p>
            </div>
            <div className="flex flex-col">
              <h3 className="text-text text-lg font-bold">
                Weighted Data Quality
              </h3>
              <p className="text-primary text-3xl font-bold">-</p>
            </div>
          </div>
          <div className="flex flex-col gap-4 p-4 bg-bg-3 border border-border-muted rounded-lg">
            <h4 className="text-text font-semibold">
              Emissions by Industry Sector
            </h4>
          </div>
          <div className="flex flex-col gap-4 p-4 bg-bg-3 border border-border-muted rounded-lg">
            <h4 className="text-text font-semibold">
              Data Quality Distribution:
            </h4>
          </div>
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
      )}
    </div>
  );
};

export default SectorGrouping;