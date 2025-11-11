"use client";

import { Card } from "@/components/ui/card";
import { memo, useCallback, useState } from "react";
import type { IroFormSectionProps } from "../../types";
import RiskAssessmentFields from "./RiskAssessmentFields";
import RiskAssessmentHeader from "./RiskAssessmentHeader";

const RiskAssessmentSectionBase = ({ form }: IroFormSectionProps) => {
    const [isOpen, setIsOpen] = useState<boolean>(true);

    const toggleOpen = useCallback(() => {
        setIsOpen((prev) => !prev);
    }, []);

    return (
        <section className="rounded-2xl border border-border/60 bg-card shadow-sm">
            <Card className="border-0 shadow-none">
                <RiskAssessmentHeader isOpen={isOpen} onToggle={toggleOpen} />
                {isOpen && <RiskAssessmentFields form={form} />}
            </Card>
        </section>
    );
};

const RiskAssessmentSection = memo(RiskAssessmentSectionBase);
export default RiskAssessmentSection;
