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
import { Trash2 } from "lucide-react";
import HoldingsTable from "./HoldingsTable";
import { Holding, SectorData } from "./types";

interface SectorCardProps {
  sectorIndex: number;
  sectorData: SectorData;
  holdings: Holding[];
  showDelete: boolean;
  onSectorDataChange: (field: keyof SectorData, value: string) => void;
  onHoldingChange: (holdingIndex: number, field: keyof Holding, value: string) => void;
  onDeleteHolding: (holdingIndex: number) => void;
  onAddHolding: () => void;
  onDeleteSector: () => void;
}

const SectorCard = ({
  sectorIndex,
  sectorData,
  holdings,
  showDelete,
  onSectorDataChange,
  onHoldingChange,
  onDeleteHolding,
  onAddHolding,
  onDeleteSector,
}: SectorCardProps) => {
  return (
    <div className="flex flex-col gap-4 border border-border-muted rounded-lg p-4 bg-background">
      <div className="flex justify-between items-end gap-5">
        <div className="flex-1">
          <Label htmlFor={`sector-${sectorIndex}`} className="mb-2">
            Sector <span className="text-danger">*</span>
          </Label>
          <Select
            value={sectorData.sector}
            onValueChange={(value) => onSectorDataChange("sector", value)}
          >
            <SelectTrigger className="w-[200px] border-border" id={`sector-${sectorIndex}`}>
              <SelectValue placeholder="Select a sector" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              <SelectItem value="Technology">Technology</SelectItem>
              <SelectItem value="Healthcare">Healthcare</SelectItem>
              <SelectItem value="Finance">Finance</SelectItem>
              <SelectItem value="Consumer Discretionary">Consumer Discretionary</SelectItem>
              <SelectItem value="Energy">Energy</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {showDelete && (
          <Button
            variant="ghost"
            className="text-danger hover:text-danger-hover hover:bg-danger/10"
            onClick={onDeleteSector}
          >
            Delete <Trash2 className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div>
          <Label htmlFor={`holdings-${sectorIndex}`} className="mb-2">
            Number of Holdings <span className="text-danger">*</span>
          </Label>
          <Input
            id={`holdings-${sectorIndex}`}
            placeholder="e.g., 50"
            value={sectorData.numberOfHoldings}
            onChange={(e) => onSectorDataChange("numberOfHoldings", e.target.value)}
            className="border-border"
          />
        </div>
        <div>
          <Label htmlFor={`market-value-${sectorIndex}`} className="mb-2">
            Total Market Value ($M) <span className="text-danger">*</span>
          </Label>
          <Input
            id={`market-value-${sectorIndex}`}
            placeholder="e.g., 500"
            value={sectorData.totalMarketValue}
            onChange={(e) => onSectorDataChange("totalMarketValue", e.target.value)}
            className="border-border"
          />
        </div>
        <div>
          <Label htmlFor={`market-cap-${sectorIndex}`} className="mb-2">
            Avg Market Cap ($B) <span className="text-danger">*</span>
          </Label>
          <Input
            id={`market-cap-${sectorIndex}`}
            placeholder="e.g., 50"
            value={sectorData.avgMarketCap}
            onChange={(e) => onSectorDataChange("avgMarketCap", e.target.value)}
            className="border-border"
          />
          <p className="text-xs text-text-muted mt-1">For EVIC calculation</p>
        </div>
        <div>
          <Label htmlFor={`subsector-${sectorIndex}`} className="mb-2">
            Sub-Sector Focus <span className="text-danger">*</span>
          </Label>
          <Select
            value={sectorData.subSectorFocus}
            onValueChange={(value) => onSectorDataChange("subSectorFocus", value)}
          >
            <SelectTrigger className="w-full border-border" id={`subsector-${sectorIndex}`}>
              <SelectValue placeholder="Select a technology" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              <SelectItem value="Software">Software</SelectItem>
              <SelectItem value="Hardware">Hardware</SelectItem>
              <SelectItem value="Semiconductors">Semiconductors</SelectItem>
              <SelectItem value="Internet Services">Internet Services</SelectItem>
              <SelectItem value="FinTech">FinTech</SelectItem>
              <SelectItem value="Mixed">Mixed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor={`data-avail-${sectorIndex}`} className="mb-2">
            Data Availability <span className="text-danger">*</span>
          </Label>
          <Select
            value={sectorData.dataAvailability}
            onValueChange={(value) => onSectorDataChange("dataAvailability", value)}
          >
            <SelectTrigger className="w-full border-border" id={`data-avail-${sectorIndex}`}>
              <SelectValue placeholder="Select availability" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              <SelectItem value="High (> 75% report)">High (&#62; 75% report)</SelectItem>
              <SelectItem value="Medium (25% - < 75% report)">Medium (25% - &#60; 75% report)</SelectItem>
              <SelectItem value="Low (< 25% report)">Low (&#60; 25% report)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor={`bond-equity-${sectorIndex}`} className="mb-2">
            Bond/Equity Mix <span className="text-danger">*</span>
          </Label>
          <Select
            value={sectorData.bondEquityMix}
            onValueChange={(value) => onSectorDataChange("bondEquityMix", value)}
          >
            <SelectTrigger className="w-[200px] border-border" id={`bond-equity-${sectorIndex}`}>
              <SelectValue placeholder="Select mix" />
            </SelectTrigger>
            <SelectContent className="bg-background border-border">
              <SelectItem value="100% Equity">100% Equity</SelectItem>
              <SelectItem value="75% Equity / 25% Bond">75% Equity / 25% Bond</SelectItem>
              <SelectItem value="50% Equity / 50% Bond">50% Equity / 50% Bond</SelectItem>
              <SelectItem value="25% Equity / 75% Bond">25% Equity / 75% Bond</SelectItem>
              <SelectItem value="100% Bond">100% Bond</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <p className="bg-primary/10 text-text font-semibold p-4 rounded-lg mt-4">
        Group Emissions Estimate: <span className="font-medium">- tCO₂e </span>
      </p>

      <HoldingsTable
        holdings={holdings}
        onHoldingChange={onHoldingChange}
        onDeleteHolding={onDeleteHolding}
      />

      <div className="flex justify-between">
        <Button
          onClick={onAddHolding}
          variant="outline"
          className="text-primary border-0 bg-primary/10 hover:bg-primary/20"
        >
          + Add Holding
        </Button>
      </div>
    </div>
  );
};

export default SectorCard;