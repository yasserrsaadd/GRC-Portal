
"use client";

import { Card } from "@/components/ui/card";
import { memo, useCallback, useState } from "react";
import type { IroFormSectionProps } from "../../types";
import RiskIdentificationFields from "./RiskIdentificationFields";
import RiskIdentificationHeader from "./RiskIdentificationHeader";

const RiskIdentificationSectionBase = ({
  form,
}: IroFormSectionProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return (
    <section className="rounded-2xl border border-border/60 bg-card shadow-sm">
      <Card className="border-0 shadow-none">
        <RiskIdentificationHeader isOpen={isOpen} onToggle={toggleOpen} />
        {isOpen && <RiskIdentificationFields form={form} />}
      </Card>
    </section>
  );
};

const RiskIdentificationSection = memo(RiskIdentificationSectionBase);
export default RiskIdentificationSection;
