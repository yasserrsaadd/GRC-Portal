"use client";

import { Card } from "@/components/ui/card";
import { memo, useCallback, useState } from "react";
import type { IroFormSectionProps } from "../../types";
import ImpactContextFields from "./ImpactContextFields";
import ImpactContextHeader from "./ImpactContextHeader";

const ImpactContextSectionBase = ({ form }: IroFormSectionProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return (
    <section className="rounded-2xl border border-border/60 bg-card shadow-sm">
      <Card className="border-0 shadow-none">
        <ImpactContextHeader isOpen={isOpen} onToggle={toggleOpen} />
        {isOpen && <ImpactContextFields form={form} />}
      </Card>
    </section>
  );
};

const ImpactContextSection = memo(ImpactContextSectionBase);
export default ImpactContextSection;
