"use client";

import { Card } from "@/components/ui/card";
import { memo, useCallback, useState } from "react";
import type { IroFormSectionProps } from "../../types";
import EsgIndicatorsFields from "./EsgIndicatorsFields";
import EsgIndicatorsHeader from "./EsgIndicatorsHeader";

const EsgIndicatorsSectionBase = ({ form }: IroFormSectionProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return (
    <section className="rounded-2xl border border-border/60 bg-card shadow-sm">
      <Card className="border-0 shadow-none">
        <EsgIndicatorsHeader isOpen={isOpen} onToggle={toggleOpen} />
        {isOpen && <EsgIndicatorsFields form={form} />}
      </Card>
    </section>
  );
};

const EsgIndicatorsSection = memo(EsgIndicatorsSectionBase);
export default EsgIndicatorsSection;
