"use client";

import FossilFuelEnergy from "./FossilFuelEnergy";
import RenewableEnergy from "./RenewableEnergy";

interface EnergyGenerationProps {
  onSectionChange: (section: string, data: any) => void;
}

const EnergyGeneration: React.FC<EnergyGenerationProps> = ({ onSectionChange }) => {
  return (
    <div className="bg-background border border-border-muted p-4 rounded-lg">
      <h2 className="text-2xl font-semibold py-4">
        Energy Generation Projects
      </h2>
      <RenewableEnergy onChange={(data) => onSectionChange("renewableEnergy", data)} />
      <FossilFuelEnergy onChange={(data) => onSectionChange("fossilFuelEnergy", data)} />
    </div>
  );
};

export default EnergyGeneration;