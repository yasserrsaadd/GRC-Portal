import { Button } from "@/components/ui/button";
import React from "react";

interface SectorButtonsProps {
  onAddSector: (sectorName: string) => void;
}

const SECTOR_NAMES = [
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

export const SectorButtons: React.FC<SectorButtonsProps> = ({ onAddSector }) => {
  return (
    <div className="flex flex-col gap-4 p-4 border border-border-muted rounded-lg bg-background">
      <h2 className="text-lg font-semibold text-text">Sectors</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {SECTOR_NAMES.map((sectorName) => (
          <Button
            key={sectorName}
            variant="outline"
            className="bg-primary/10 text-primary border-primary hover:bg-primary hover:text-bg-1"
            onClick={() => onAddSector(sectorName)}
          >
            + {sectorName}
          </Button>
        ))}
      </div>
    </div>
  );
};