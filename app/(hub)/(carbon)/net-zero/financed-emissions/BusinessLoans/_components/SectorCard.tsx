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
import React from "react";

export interface Sector {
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

interface SectorCardProps {
  sector: Sector;
  onInputChange: (sectorId: number, field: keyof Sector, value: string) => void;
  onToggleCollapse: (sectorId: number) => void;
  onRemove: (sectorId: number) => void;
}

export const SectorCard: React.FC<SectorCardProps> = ({
  sector,
  onInputChange,
  onToggleCollapse,
  onRemove,
}) => {
  return (
    <div className="flex flex-col gap-4 border border-border-muted rounded-lg p-4 bg-background">
      <div className="flex justify-between">
        <h4 className="text-lg font-semibold text-text">{sector.name}</h4>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            className="bg-bg-4 hover:bg-bg-5 text-text"
            onClick={() => onToggleCollapse(sector.id)}
          >
            {sector.collapsed ? "Expand" : "Collapse"}
          </Button>
          <Button
            variant="destructive"
            className="bg-danger-muted hover:bg-danger text-bg-1"
            onClick={() => onRemove(sector.id)}
          >
            Remove
          </Button>
        </div>
      </div>
      {!sector.collapsed && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor={`borrowers-${sector.id}`}>
              Number of Borrowers <span className="text-danger">*</span>
            </Label>
            <Input
              id={`borrowers-${sector.id}`}
              placeholder="e.g., 150"
              value={sector.borrowers}
              onChange={(e) => onInputChange(sector.id, "borrowers", e.target.value)}
              className="bg-background text-text border-border mt-2"
            />
          </div>
          <div>
            <Label htmlFor={`outstanding-${sector.id}`}>
              Total Outstanding ($M) <span className="text-danger">*</span>
            </Label>
            <Input
              id={`outstanding-${sector.id}`}
              placeholder="e.g., 250.5"
              value={sector.outstanding}
              onChange={(e) => onInputChange(sector.id, "outstanding", e.target.value)}
              className="bg-background text-text border-border mt-2"
            />
          </div>
          <div>
            <Label htmlFor={`assets-${sector.id}`}>
              Avg Borrower Assets ($M) <span className="text-danger">*</span>
            </Label>
            <Input
              id={`assets-${sector.id}`}
              placeholder="e.g., 500"
              value={sector.avgAssets}
              onChange={(e) => onInputChange(sector.id, "avgAssets", e.target.value)}
              className="bg-background text-text border-border mt-2"
            />
          </div>
          <div className="w-full">
            <Label htmlFor={`subsector-${sector.id}`}>
              Sub-Sector <span className="text-danger">*</span>
            </Label>
            <Select
              value={sector.subSector}
              onValueChange={(value) => onInputChange(sector.id, "subSector", value)}
            >
              <SelectTrigger
                className="w-full bg-background text-text-muted border-border mt-2"
                id={`subsector-${sector.id}`}
              >
                <SelectValue placeholder="Select sub-sector" />
              </SelectTrigger>
              <SelectContent className="bg-background text-text border-border">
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
            <Label htmlFor={`revenue-${sector.id}`}>
              Revenue Size Category <span className="text-danger">*</span>
            </Label>
            <Input
              id={`revenue-${sector.id}`}
              placeholder="Small (< $50M revenue)"
              value={sector.revenueSize}
              onChange={(e) => onInputChange(sector.id, "revenueSize", e.target.value)}
              className="bg-background text-text border-border mt-2"
            />
          </div>
          <div>
            <Label htmlFor={`datasource-${sector.id}`}>
              Data Source <span className="text-danger">*</span>
            </Label>
            <Select
              value={sector.dataSource}
              onValueChange={(value) => onInputChange(sector.id, "dataSource", value)}
            >
              <SelectTrigger
                className="w-full bg-background text-text-muted border-border mt-2"
                id={`datasource-${sector.id}`}
              >
                <SelectValue placeholder="Select data source" />
              </SelectTrigger>
              <SelectContent className="bg-background text-text border-border">
                <SelectItem value="sector_specific">sector_specific</SelectItem>
                <SelectItem value="reported">reported</SelectItem>
                <SelectItem value="general_sector">general_sector</SelectItem>
              </SelectContent>
            </Select>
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
  );
};