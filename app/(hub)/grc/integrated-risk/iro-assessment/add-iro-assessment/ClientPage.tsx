"use client";

import { Form } from "@/components/ui/form";
import { useForm } from "react-hook-form";

import EsgIndicatorsSection from "./components/esg-indicators/EsgIndicatorsSection";
import ImpactContextSection from "./components/impact-context/ImpactContextSection";
import IroAssessmentSection from "./components/IroAssessmentSection";
import RiskAssessmentSection from "./components/risk-assessment/RiskAssessmentSection";
import RiskIdentificationSection from "./components/risk-identification/RiskIdentificationSection";
import RiskTreatmentSection from "./components/risk-treatment/RiskTreatmentSection";

import type { IroFormValues } from "./types";

export default function ClientPage() {
  const form = useForm<IroFormValues>({
    defaultValues: {
      // Risk Identification
      riskId: "IRO-2025-001",
      title: "",
      description: "",
      category: "",
      owner: "",
      division: "",
      dateIdentified: "",

      // Risk Assessment
      likelihood: "",
      impactSeverity: "",
      controlEffectiveness: "",
      riskVelocity: "",

      // Risk Treatment
      responseStrategy: "",
      targetResidualScore: "",
      treatmentJustification: "",
      nextReviewDate: "",

      // Impact Context
      financialImpactEstimate: "",
      strategicObjectiveImpacted: "",
      operationalImpact: "",
      stakeholderImpact: "",

      // ESG Indicators
      esgDimension: "",
      esgSubCategory: "",
      valueChainPosition: "",
      sustainabilityNotes: "",
    },
  });

  const onSubmit = (values: IroFormValues) => {
    console.log("IRO full form values:", values);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6"
      >
        <IroAssessmentSection />

        <RiskIdentificationSection form={form} />
        <RiskAssessmentSection form={form} />
        <RiskTreatmentSection form={form} />


        <ImpactContextSection form={form} />
        <EsgIndicatorsSection form={form} />


      </form>
    </Form>
  );
}
