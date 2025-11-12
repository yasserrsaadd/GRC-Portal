"use client";
import { memo } from "react";
import { FormProvider } from "react-hook-form";
import RHFTextarea from "../fields/RHFTextarea";
import Section from "./Section";


const CauseConsequence = memo(function CauseConsequence({ form }: any) {
return (
<FormProvider {...form}>
<Section form={{}} title="Analysis">
<RHFTextarea name="cause" label="Cause (Root Cause)" placeholder="Why did this occur (systemic or process cause)?" />
<RHFTextarea name="consequence" label="Consequence (Impact)" placeholder="What could happen as a result (risk or impact)?" />
</Section>
</FormProvider>
);
});
export default CauseConsequence;