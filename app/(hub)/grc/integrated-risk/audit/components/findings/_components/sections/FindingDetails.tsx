"use client";
import { memo } from "react";
import { FormProvider } from "react-hook-form";
import RHFTextarea from "../fields/RHFTextarea";
import Section from "./Section";


const FindingDetails = memo(function FindingDetails({ form }: any) {
return (
<FormProvider {...form}>
<Section form={{}} title="Finding Details (Description)">
<RHFTextarea name="criteria" label="Criteria" placeholder="Short, clear title" />
<RHFTextarea name="condition" label="Condition (Finding Description)" placeholder="What is actually happening?" />
</Section>
</FormProvider>
);
});
export default FindingDetails;