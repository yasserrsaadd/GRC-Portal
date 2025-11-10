"use client";
import { memo } from "react";
import { FormProvider } from "react-hook-form";
import RHFSelect from "../fields/RHFSelect";
import RHFText from "../fields/RHFText";
import Section from "./Section";


const FindingMeta = memo(function FindingMeta({ form }: any) {
return (
<FormProvider {...form}>
<Section form={{}} title="Finding Details">
<RHFText name="findingId" label="Finding ID" placeholder="Auto / Enter" />
<RHFSelect name="engagementId" label="Engagement" options={["Finance Controls 2024", "HR Payroll Review 2024A"]} />
<RHFText name="relatedControlId" label="Related Control / Strategy" placeholder="Link to Control ID/Strategy" />
</Section>
</FormProvider>
);
});
export default FindingMeta;