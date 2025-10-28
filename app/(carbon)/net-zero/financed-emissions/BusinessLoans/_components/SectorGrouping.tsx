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
      <div className="flex flex-col gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900">
        <div>
          <h3 className="text-xl font-bold dark:text-white">
            Loan Portfolio by Sector
          </h3>
          <p className="text-gray-500 text-sm">
            Group your business loans by industry sector. Emission factors are
            based on PCAF sector averages.
          </p>
        </div>
        {sectors.map((sector) => (
          <div
            key={sector.id}
            className="flex flex-col gap-4 border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-900"
          >
            <div className="flex justify-between">
              <h4 className="text-lg font-semibold dark:text-white">
                {sector.name}
              </h4>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  onClick={() => toggleCollapse(sector.id)}
                >
                  {sector.collapsed ? "Expand" : "Collapse"}
                </Button>
                <Button
                  variant="destructive"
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
                    className="border-[#E5E7EB]"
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
                    className="border-[#E5E7EB]"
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
                    className="border-[#E5E7EB]"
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
                    <SelectTrigger className="w-full bg-white border border-[#E5E7EB]" id={`subsector-${sector.id}`}>
                      <SelectValue placeholder="Select sub-sector" />
                    </SelectTrigger>
                    <SelectContent className="bg-white text-black border border-[#E5E7EB]">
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
                    className="border-[#E5E7EB]"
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
                    className="bg-white dark:bg-gray-800 border-[#E5E7EB]"
                    onChange={(e) =>
                      handleSectorInputChange(
                        sector.id,
                        "dataSource",
                        e.target.value
                      )
                    }
                  />
                </div>
                <div className="p-4 bg-teal-50 dark:bg-teal-950 rounded-lg col-span-full">
                  <div className="grid grid-cols-3 justify-between text-gray-800 dark:text-white font-bold">
                    <p>Emission Factor Source</p>
                    <p>Scope 1 & 2 Intensity</p>
                    <p>Scope 3 (Optional)</p>
                  </div>
                  <hr className="border-teal-600 my-4" />
                  <div className="grid grid-cols-3 items-center justify-center text-teal-600 font-medium">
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
            className="text-teal-600 border-teal-600 hover:bg-teal-50"
            onClick={() => addSector("Energy")}
          >
            + Add industry sector
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900">
        <h2 className="text-lg font-semibold dark:text-white">Sectors</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {sectorsList.map((sectorName) => (
            <Button
              key={sectorName}
              variant="outline"
              className="text-teal-600 border-teal-600 hover:bg-teal-50"
              onClick={() => addSector(sectorName)}
            >
              + {sectorName}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900">
        <div>
          <h3 className="text-xl font-bold dark:text-white">
            Large Borrowers (Optional)
          </h3>
          <p className="text-gray-500 text-sm">
            Add specific data for your largest borrowers where emissions data is
            available
          </p>
        </div>
        {largeBorrowers.map((borrower) => (
          <div
            key={borrower.id}
            className="flex flex-col gap-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900"
          >
            <div className="flex justify-between">
              <h4 className="text-lg font-semibold dark:text-white">
                {borrower.companyName || "Company Name"}
              </h4>
              <div className="flex gap-2">
                {borrower.isEditing ? (
                  <>
                    <Button
                      variant="outline"
                      className="text-teal-600 border-teal-600 hover:bg-teal-50"
                      onClick={() => saveBorrower(borrower.id)}
                    >
                      Save
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => toggleEditBorrower(borrower.id)}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      className="text-teal-600 border-teal-600 hover:bg-teal-50"
                      onClick={() => toggleEditBorrower(borrower.id)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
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
                  className="border-[#E5E7EB]"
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
                  className="border-[#E5E7EB]"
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
                  className="border-[#E5E7EB]"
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
                  className="border-[#E5E7EB]"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Scope 1 & 2 emissions
                </p>
              </div>
            </div>
          </div>
        ))}
        <div>
          <Button
            variant="outline"
            className="text-teal-600 border-teal-600 hover:bg-teal-50"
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
        className="w-full bg-teal-600 text-white hover:bg-teal-700"
        type="button"
      >
        Calculate Portfolio Emissions
      </Button>

      {showResults && (
        <div className="mt-4 flex flex-col gap-4 p-4 bg-teal-50 dark:bg-teal-950 border border-gray-200 dark:border-gray-700 rounded-lg">
          <h3 className="text-gray-800 dark:text-white text-xl font-bold">
            Portfolio Emissions Results
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 p-4">
            <div className="flex flex-col">
              <h3 className="text-gray-800 dark:text-white text-lg font-bold">
                Total Financed Emissions
              </h3>
              <p className="text-teal-600 text-3xl font-bold">
                <span className="text-gray-500 text-xs font-normal">MtCO₂e</span>
              </p>
            </div>
            <div className="flex flex-col">
              <h3 className="text-gray-800 dark:text-white text-lg font-bold">
                Emission Intensity
              </h3>
              <p className="text-teal-600 text-3xl font-bold">
                <span className="text-gray-500 text-xs font-normal">
                  tCO₂e/$M
                </span>
              </p>
            </div>
            <div className="flex flex-col">
              <h3 className="text-gray-800 dark:text-white text-lg font-bold">
                Coverage Rate
              </h3>
              <p className="text-teal-600 text-3xl font-bold">%</p>
            </div>
            <div className="flex flex-col">
              <h3 className="text-gray-800 dark:text-white text-lg font-bold">
                Weighted Data Quality
              </h3>
              <p className="text-teal-600 text-3xl font-bold">-</p>
            </div>
          </div>
          <div className="flex flex-col gap-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h4 className="text-gray-800 dark:text-white font-semibold">
              Emissions by Industry Sector
            </h4>
          </div>
          <div className="flex flex-col gap-4 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h4 className="text-gray-800 dark:text-white font-semibold">
              Data Quality Distribution:
            </h4>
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