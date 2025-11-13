"use client";

import { Card } from "@/components/ui/card";
import { memo, useCallback, useState } from "react";
import type { IroFormSectionProps } from "../../types";
import RiskTreatmentFields from "./RiskTreatmentFields";
import RiskTreatmentHeader from "./RiskTreatmentHeader";

const RiskTreatmentSectionBase = ({ form }: IroFormSectionProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return (
    <section className="rounded-2xl border border-border/60 bg-card shadow-sm">
      <Card className="border-0 shadow-none">
        <RiskTreatmentHeader isOpen={isOpen} onToggle={toggleOpen} />
        {isOpen && <RiskTreatmentFields form={form} />}
      </Card>
    </section>
  );
};

const RiskTreatmentSection = memo(RiskTreatmentSectionBase);
export default RiskTreatmentSection;
